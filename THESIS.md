# Timeline - Time-Aware Spreadsheet

**Author**: Bc. Tomáš Boďa \
**Supervisor**: Mgr. Tomáš Petříček, Ph.D.

## Outline

- spreadsheet rendering engine
    - virtualized spreadsheet (canvases, cells)
    - selection
- spreadsheet evaluation engine
    - lexer, parser, runtime
    - dependency graph & dirty evaluation
    - time references
    - aliases, lambdas
- discrete time
    - time-aware cells
    - time-aware ranges
- real-time visualisation
    - composable graphs
    - graph sidebar, graph cells
- advanced features
    - datasets
    - stop condition, reset condition
    - keystrokes (keypress, keyhold)

1. abstract
2. introduction
3. example (projectile motion)
4. discrete time (time-aware cells & ranges)
5. spreadsheet evaluation engine
6. spreadsheet rendering engine
7. real-time visualisation
8. case studies (flappy bird, planetary orbit, trading strategies)
9. advanced features

## Abstract

Spreadsheets are often described as the most widely used programming systems due to their direct and transparent approach for handling tabular data. However, their fundamentally two-dimensional structure limits their ability to express rich computations, such as analyses of historical data, time-aware physics simulations or other evolving systems. This thesis presents Timeline, a spreadsheet that introduces an abstraction layer of discrete time into the spreadsheet paradigm. Timeline extends the formula language with temporal references, enabling cells to evolve over time and access values from previous time steps. Its design draws on synchronous dataflow languages to structure computations over time as well as coeffect systems to statically determine and minimize the required historical state. Although this extension appears modest, our case studies reveal a broader insight - a wide range of programming language concepts can be directly applied in the spreadsheet setting. Using Timeline, it is possible to model various physics simulations, backtest trading strategies on historical data or even build simple, interactive games.

Spreadsheets are often described as the most widely used programming systems in the world, mostly due to their transparent and accessible approach to handling two-dimensional, tabular data. However, their fundamentally two-dimensional structure limits their ability to express rich computations such as analyses of historical data, time-aware simulations and interactive, evolving systems. Building upon these limitations, this thesis presents Timeline, a spreadsheet system that provides an abstraction layer of discrete time into the spreadsheet paradigm. Timeline extends the formula language with temporal references, enabling cells to access values from previous time steps. Although this extension appears modest, it reveals a broader insight - a wide range of advanced programming language concepts can be directly applied in the spreadsheet setting. The design and implementation of the core evaluation engine draws on synchronous dataflow languages to structure computations over time, coeffect systems to statically determine and minimize the required historical state and functional reactive programming to support interactive behaviour. Using Timeline, it is possible to model dynamic analyses of historical data, time-aware physics simulations and even simple interactive games directly inside the spreadsheet. All in all, this work shows that established programming language techniques can be successfully adapted beyond their original domain, substantially increasing the expressive capabilities of spreadsheets without sacrificing their accessibility.

## Case Study

Before diving into the core concepts and implementation of time-aware spreadsheet, let us showcase Timeline on a representative case study that highlights the benefits of our system. The case study represents a simple physics simulation of firing projectiles (cannonballs) in a two-dimensional space.

In this case study, we want to introduce an arbitrary number of projectiles that are fired from a specific point in a two-dimensional environment. Each projectile is fired at a certain angle and with a certain speed. The environment uses basic physics concepts, such as gravity and air resistance, which make the projectiles slow down and eventually fall onto the ground using a bent curve trajectory of their flight.

Although the position of each projectile at a specific point in time can be represented using an analytical formula, adding air resistance to the model requires building the simulation in a progressive manner, as the velocities of the projectiles need to be updated iteratively as time progresses. Due to these reasons, analytical approach to this problem is not sufficient. Timeline allows running the simulation progressively, calculating each new time step from the values in previous time steps, which allows us to capture these changes natively.

Firstly, we define global constants, namely gravity and air resistance:

- `GRAVITY` is defined as `= 9.81`
- `AIR_RESIST` is defined as `= 0.05`

![projectiles-01](/public/thesis/projectiles-01.png)

Now let us define three projectiles together with their initial `x` and `y` positions, launch angles and speeds:

- `X_POS` is set to `= 0` for all projectiles
- `Y_POS` is set to `= 100` for all projectiles
- `ANGLE` is set to `= 15` for all projectiles
- `SPEED` is set to `= 300`, `= 350` and `= 400` respectively

![projectiles-02](/public/thesis/projectiles-02.png)

Based on the projectiles' positions, angles and speeds, we can define their initial `x` and `y` velocities using basic trigonometry functions:

- `X_VEL` is defined as `= SPEED * COS(RADIANS(ANGLE))`
- `Y_VEL` is defined as `= SPEED * SIN(RADIANS(ANGLE))`

![projectiles-03](/public/thesis/projectiles-03.png)

Since we want to handle air resistance, we need to define two new variables for each projectile, which are the `x` and `y` drags.

- `X_DRAG` is defined as `= -AIR_RESIST * X_VEL`
- `Y_DRAG` is defined as `= -AIR RESIST * Y_VEL`

![projectiles-04](/public/thesis/projectiles-04.png)

In each new time step, we need to update the `x` and `y` velocities and based on these velocities update the `x` and `y` positions of the projectiles. For this, we use the following formulas.

- `X_VEL` is updated as `=> X_VEL[-1] + X_DRAG` where `X_VEL[-1]` denotes the value of `X_VEL` at the previous time step
- `Y_VEL` is updated as `=> Y_VEL[-1] + Y_DRAG - GRAVITY` where `Y_VEL[-1]` denotes the value of `Y_VEL` at the previous time step

Now we can update the `x` and `y` positions of the projectiles using the updated velocities as follows.

- `X_POS` is updated as `=> X_POS[-1] + X_VEL` where `X_POS[-1]` denotes the value of `X_POS` at the previous time step
- `Y_POS` is updated as `=> Y_POS[-1] + Y_VEL` where `Y_POS[-1]` denotes the value of `Y_POS` at the previous time step

Now that the projectiles are correctly defined based on simple physics rules, we can step through time and observe how their properties, namely the `x` and `y` positions evolve in time. However, these numerical values are not sufficient for us to see how the projectiles move through space. Let us render a graph of their trajectories using the built-in visualisation engine, which will be introduced later in this paper.

![projectiles-05](/public/thesis/projectiles-05.png)

As we can observe in the graph, the projectiles' trajectories shape a bent curve that becomes more skewed as time progresses, which is the result of applying air resistance to the projectiles' physics. Moreover, the initial speed affects the total distance of the projectile's trajectory. We can see that our simple physics simulation works as expected.

## Built-in Time

The core innovation of Timeline is the integration of discrete time as a native feature of the spreadsheet environment. This addition introduces several fundamental changes to how cells and references behave and how they are interpreted.

In Timeline, cells hold the history of their previous values for each point in time. When we step through time, each new computed value of a cell is appended to its history state. This addition allows us to reference not only current cell values, but also their previous values at any point in time. In practical terms, this is achieved by adding the ability to specify the index of the previous value of a cell we want to reference.

### Time-Aware Cells

In order to reference a previous value of a cell, we can specify a numeric index to its history state. The index must be a negative number that represents the number of steps to go back in history from the current step in order to retrieve the cell's value. This numeric index is enclosed by brackets directly after specifying the cell reference. For instance:

- `B2` references the current value of `B2`, just like in conventional spreadsheets
- `B2[-1]` references the previous value of `B2`
- `B2[-5]` references the fifth last previous value of `B2`
- `B2[-RANDBETWEEN(5, 10)]` computes a random index between `-5` and `-10`

If the index goes beyond the current time step (e.g. `-10` when the current time step is `5`), a pre-defined default value is used instead of an error.

### Time-Aware Ranges

Just as we are able to reference a single previous value of a cell, we can also reference previous values of an entire cell range using the same syntax. For instance, `B1:B5[-5]` references the cell range `B1:B5`, but it takes the fifth last previous value of all cells in that range.

Moreover, we can reference a range of previous values of a single cell using two indexes. For instance, `B2[-2:-5]` references the second, third, fourth and fifth previous value of cell `B2`, resulting in an array of values.

Last but not least, we can combine these two approaches to reference a three-dimensional, cuboid range of values. For instance, `B2:B5[-2:-5]` references the range `B2:B5` and for each cell in that range, it retrieves the second, third, fourth and fifth previous value, resulting in 16 values in total (4 for all cells in the range times 4 previous values for each of the cells).

### Self-References

With the introduction of time-aware references naturally comes the question of what happens if a cell attempts to calculate its new value based on its own previous value. In an intuitive sense, this created an infinite cycle and the cell cannot be evaluated. There are several ways how to handle this problem and in this section, we are going to explain how Timeline copes with it.

When a cell attempts to reference itself, Timeline raises an error and the cell is not evaluated. However, Timeline provides a way to tackle this issue using a language construct called the dual-assignment syntax. In Timeline, each cell can have either one or two formulas. If only one formula is provided, it is treated as the primary formula. If two formulas are provided, the first one is treated as the default formula, whereas the second one is treated as the primary formula. The default formula is evaluated and used only in the very first time step of the simulation. In all subsequent steps, the primary formula is used for evaluation.

When a cell wants to reference its own previous value, it must provide a default formula, which is used as the base value for which the new values are generated for. Let us showcase this mechanism on a simple example:

- `A1` has the formula `= 1 => A1[-1] + 1`

In the first time step, `A1` is evaluated to `1` using its default formula. In the next step, `A1` attempts to retrieve its previous value, and since this previous value is already evaluated, this evaluation is safe to perform. Therefore, in the second time step, `A1` will evaluate to `1 + 1`, which is `2`. In the next time step, `A2` will be evaluated to `2 + 1` which is `3`. In this example, we created a simple counter that starts at `1` and is incremented by `1` in each new time step.

### Topological Cycles

In simple terms, a spreadsheet can be understood as a directed dependency graph, where each node represents a single cell and each directed edge represents the dependencies of this node. Although spreadsheet dependency graphs are meant to be acyclic, cycles are a very common problem and need to be handled with care. In Timeline, the notion of cycles is even trickier, since the dependency egdes can go through different time steps, making the graph more complicated.

If `A1` references `B2` and `B2` references `A1`, this scenario cannot be evaluated reasonably and results in an error of a single cell from the dependency cycle in order to break it. However, this cycle can be broken explicitly by using an edge that goes from a node in one time step to a node in a different time step. For instance, if `A1` references `B2` and `B2` references `A1[-1]`, this scenario can be easily evaluated, since `B2` uses a value that has already been evaluated before. This is because the cycle is no longer a cycle, since `A1` and `A1[-1]` are in abstract terms two different nodes.

With the introduction of built-in time, there are several such nuances that are handled explicitely by the spreadsheet evaluation engine. More on these special cases in the later sections of this paper.

## Spreadsheet Rendering Engine

The rendering engine is a module responsible for rendering a grid of cells of arbitrary dimensions in the browser with heavy focus on speed and performance. For the purposes of this thesis, we decided to provide our own implementation of the underlying rendering engine to provide full customization support tailored to our use case. Let us briefly explain the motivation behind this decision.

### Motivation

In today's JavaScript and React ecosystem, there are various libraries focused on DOM virtualisation, performance optimisation or even production-ready spreadsheet rendering engines. First and foremost, there is the open-source library called [React Grid](https://github.com/silevis/reactgrid) which provides a spreadsheet grid component for React with a rich set of Excel-like functionality such as cell styling, copy/paste options, resizing of rows and columns and many others. Some similar libraries also include [JSpreadsheet](https://jspreadsheet.com/) and [React Spreadsheet](https://github.com/iddan/react-spreadsheet), which are quite performant and provide the basic spreadsheet options for users. Apart from these production-ready spreadsheet libraries, there are several low-level libraries that provide pure DOM virtualisation, such as [React Virtualized](https://github.com/bvaughn/react-virtualized) or [React Window](https://github.com/bvaughn/react-window). These libraries handle DOM optimisations, so that only visible content is truly rendered, optimizing performance and load time.

We have tried several of these tools to see if we could use them to implement the spreadsheet rendering engine for Timeline. As far as the production-ready spreadsheet grid libraries are concerned, we have found these to not suite our use case, since it is difficult to adjust them to the needs of the built-in time of Timeline. We needed full, low-level control of the underlying components, which these often don't provide or are difficult to manage. As far as the DOM virtualisation libraries are concerned, we were able to make them work quite easily. However, they come with some pitfalls that we couldn't manage to work around, which are mostly some special rendering bugs or performance issues. Due to these reasons, we decided to implement the underlying spreadsheet rendering engine with DOM virtualization from the ground-up, which results in a smooth and seamless experience.

### Architecture

At architectural level, there are several layers to a virtualized spreadsheet grid. Each layer aims to optimize the performance in order to handle an arbitrary number of cells without affecting performace.

#### High-level Overview

##### Naive Approach

In an intuitive sense, a spreadsheet is just a grid of cells rendered onto the DOM. To create this grid, we could naively loop through all rows and all columns and render a `div` element for each cell onto the container.

However, we have found that with higher numbers of cells, it takes several seconds for the browser to load and render this grid, only to discover that scrolling and interacting with it is even less performant and introduces heavy lagging.

This is naturally not the correct way to implement a performant, generalized spreadsheet rendering engine and several fundamental changes need to be made to its core inner implementation.

##### Virtualized Grid

The first fundamental optimization we could make is to render only the cells visible in the viewport. This is also called virtualization and is one of the most important optimization as it limits the total number of rendered cells at each point in time to a constant amount. In terms of implementation, we could split the grid to a set of panels, each holding a subset of cells and each having roughly the size of the viewport. Then, we could render only the panels that intersect with this viewport. In this way, at most four panels will be rendered at all times. This approach is much more performant than the naive implementation, but could still be optimized further.

##### Canvases

The second fundamental optimization is how we represent cells in the DOM. In most real-world spreadsheets, the majority of cells are empty (not holding any formula or value). Therefore, we do not need to render a `div` element for each cell in the grid, since re-rendering DOM elements is quite expensive. Instead, we could represents the grid in a way that it mimics a real spreadsheet grid, but limits the number of DOM elements rendered to it.

For these reasons, we represent the grid panels using `canvas` elements. Each canvas draws the vertical and horizontal lines representing the row and column dividers, mimicking the look of a spreadsheet grid while rendering only one HTML element per panel. This massively reduces rendering time and improves the smoothness of scrolling.

##### Cells

To further improve the performance of the spreadsheet rendering engine, we render only cells that hold a formula or a value, since we want to display this value in the grid. In technical terms, every time a cell is created, we create a `div` element for it and place it on top of the virtualized grid with absolute positioning, specifically where it belongs. In this way, only the really used cells are rendered, minimizing the rendering time. Similarly to the virtualization of the grid panels, if a cell is not visible in the viewport, we can skip its rendering altogether, reducing the total number of rendered cells only to the viewport dimensions.

### Technical Details

#### Virtualized Spreadsheet

The main purpose of the `spreadsheet.virtualized.tsx` component is to capture the current scroll position inside the spreadsheet grid container and calculate the visible canvases and cells which need to be rendered.

Based on the current `x` and `y` scroll position, it calculates the row/column index of the first, top-left canvas as well as the last, bottom-right canvas. Then it loops through all visible canvases (from the top-left canvas indexes to the bottom-right canvas indexes) and generates an array of all canvases visible inside the viewport that it needs to render. In this calculation, we need to be extra careful to not depend on total spreadsheet dimensions and looping through them, as it would slow down performance rapidly.

First, we calculate the row/column indexes of the two boundary canvases.

```ts
const firstCanvasColIndex = Math.max(
    Math.floor(scroll.x / CANVAS_WIDTH),
    0
);
const lastCanvasColIndex = Math.min(
    Math.floor((scroll.x + size.width) / CANVAS_WIDTH),
    HORIZONTAL_CANVAS_COUNT - 1,
);
const firstCanvasRowIndex = Math.max(
    Math.floor(scroll.y / CANVAS_HEIGHT),
    0
);
const lastCanvasRowIndex = Math.min(
    Math.floor((scroll.y + size.height) / CANVAS_HEIGHT),
    VERTICAL_CANVAS_COUNT - 1,
);
```

Then, we generate the row/column indexes of all canvases in this visible range.

```ts
const canvasesInViewport: Canvas[] = [];

for (let i = firstCanvasColIndex; i <= lastCanvasColIndex; i++) {
    for (let j = firstCanvasRowIndex; j <= lastCanvasRowIndex; j++) {
        const canvas: Canvas = {
            row: j,
            col: i,
            top: j * CANVAS_HEIGHT,
            left: i * CANVAS_WIDTH,
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
            index: j * HORIZONTAL_CANVAS_COUNT + i,
        };

        canvasesInViewport.push(canvas);
    }
}

return canvasesInViewport;
```

Then, we loop through all canvases calculated canvases and render them onto the spreadsheet container.

```ts
interface CanvasesProps {
    canvases: Canvas[];
}

const Canvases = ({ canvases }: CanvasesProps) => (
    <List
        items={canvases}
        render={(canvas) => (
            <SpreadsheetCanvas
                key={canvas.index}
                {...canvas}
            />
        )}
    />
);
```

As far as cells are concerned, we can employ the same mechanism to render only the subset of cells that are visible in the viewport.

First, we calculate the visible range of cells in the viewport.

```ts
const visibleRange = useMemo(() => {
    const rowStart = Math.max(
        Math.floor(scroll.y / CELL_HEIGHT) - CELL_BUFFER,
        0,
    );
    const rowEnd = Math.min(
        Math.ceil((scroll.y + size.height) / CELL_HEIGHT) + CELL_BUFFER,
        ROWS,
    );
    const colStart = Math.max(
        Math.floor(scroll.x / CELL_WIDTH) - CELL_BUFFER,
        0,
    );
    const colEnd = Math.min(
        Math.ceil((scroll.x + size.width) / CELL_WIDTH) + CELL_BUFFER,
        COLS,
    );

    return { rowStart, rowEnd, colStart, colEnd };
}, [size, scroll]);
```

Then, we create the subset of cells in this visible range.

```ts
const cells = useMemo(() => {
    const { rowStart, rowEnd, colStart, colEnd } = visibleRange;

    return data.filter((cell) => {
        return (
            cell.ri >= rowStart &&
            cell.ri < rowEnd &&
            cell.ci >= colStart &&
            cell.ci < colEnd
        );
    });
}, [data, visibleRange]);
```

Finally, we render these cells onto the spreadsheet container.

```ts
interface CellsProps {
    cells: CellData[];
}

const Cells = ({ cells }: CellsProps) => {
    return (
        <List
            items={cells}
            render={(cell) => (
                <SpreadsheetCell key={cell.cellId} {...cell} />;
            )}
        />
    );
};
```

#### Canvas

The `spreadsheet.canvas.tsx` component is responsible for rendering a single `canvas` element representing one panel of the spreadsheet grid. It accepts the row and column indexes as props, calculates the CSS `top`, `left`, `width` and `height` values, draws colored row/columns divider lines onto the canvas and renders it onto the spreadsheet container.

```jsx
<canvas
    ref={canvasRef}
    className="absolute z-10"
    style={{ top, left, width, height }}
/>
```

#### Cells

The `spreadsheet.cell.tsx` component is responsible for rendering a single cell together with its calculated value onto the spreadsheet grid. It handles custom cell styling based on its runtime value and manages its state

#### Spreadsheet Wrapper

The main purpose of the `spreadsheet.wrapper.tsx` component is to render additional, spreadsheet-related components and logic on top of the virtualized spreadsheet. Under the hood, it uses the virtualized spreadsheet and builds on top of it by extending it with cell selection, highlighting cell references or rendering the left row indicators and top column indicators.

```tsx
const { Selection } = useSelection();
const { Reference } = useReference();

...

<VirtualizedSpreadsheet {...props}>
    <Selection />
    <Reference />
</VirtualizedSpreadsheet>
```

This component further handles `onMouseDown`, `onMouseMove` and `onMouseUp` functions that update the `useSelection` hook to capture user cell selection.

## References

1. Agent Based Modelling and Simulation tools: A review of the state-of-art software
    - https://www.sciencedirect.com/science/article/abs/pii/S1574013716301198?via%3Dihub

2. Spreadsheet Programming
    - https://onlinelibrary.wiley.com/doi/10.1002/9780470050118.ecse415

3. Type inference for spreadsheets
    - https://dl.acm.org/doi/10.1145/1140335.1140346

4. A non-tabular spreadsheet with broad applicability
    - https://dl.acm.org/doi/10.1145/3191697.3214343

5. The synchronous languages 12 years later
    - https://ieeexplore.ieee.org/document/1173191

6. On the cost semantics for spreadsheets with sheet-defined functions
    - https://www.sciencedirect.com/science/article/pii/S2590118422000120?via%3Dihub

7. On the semantics for spreadsheets with sheet-defined functions
    - https://www.sciencedirect.com/science/article/pii/S2590118420300204?via%3Dihub

8. Forms/3: A first-order visual language to explore the boundaries of the spreadsheet paradigm
    - https://www.cambridge.org/core/journals/journal-of-functional-programming/article/forms3-a-firstorder-visual-language-to-explore-the-boundaries-of-the-spreadsheet-paradigm/66F1ACF22742EA28DD52608A5122E70F

9. Creating interactive web data applications with spreadsheets
    - https://dl.acm.org/doi/10.1145/2642918.2647371

10. A Spreadsheet Model for Handling Streaming Data
    - https://dl.acm.org/doi/10.1145/2702123.2702587

11. Functional reactive animation
    - https://dl.acm.org/doi/10.1145/258948.258973

12. Spreadsheet data manipulation using examples
    - https://dl.acm.org/doi/10.1145/2240236.2240260

13. The synchronous data flow programming language LUSTRE
    - https://ieeexplore.ieee.org/document/97300

14. Spreadsheets are Code: An Overview of Software Engineering Approaches Applied to Spreadsheets
    - https://ieeexplore.ieee.org/document/7476773

15. Gridlets: Reusing Spreadsheet Grids
    - https://dl.acm.org/doi/10.1145/3334480.3382806

16. A user-centred approach to functions in Excel
    - https://dl.acm.org/doi/10.1145/944705.944721

17. Elastic sheet-defined functions: Generalising spreadsheet functions to variable-size input arrays
    - https://www.cambridge.org/core/journals/journal-of-functional-programming/article/elastic-sheetdefined-functions-generalising-spreadsheet-functions-to-variablesize-input-arrays/A85E83284ADAFF27B8607BBF20175D7B

18. Object spreadsheets: a new computational model for end-user development of data-centric web applications
    - https://dl.acm.org/doi/10.1145/2986012.2986018

19. Live functional programming with typed holes
    - https://dl.acm.org/doi/10.1145/3290327

20. Composable data visualizations
    - https://www.cambridge.org/core/journals/journal-of-functional-programming/article/composable-data-visualizations/CFC3E7AFACBEE62AE3AC70AD6DF4F3D5

21. Coeffects: a calculus of context-dependent computation
    - https://dl.acm.org/doi/10.1145/2628136.2628160

22. Functional reactive programming from first principles
    - https://dl.acm.org/doi/10.1145/349299.349331

23. The Grammar of Graphics
    - https://link.springer.com/chapter/10.1007/978-3-642-21551-3_13

24. Higher-Order Spreadsheets with Spilled Arrays
    - https://link.springer.com/chapter/10.1007/978-3-030-44914-8_27

---

25. We built a spreadsheet engine from scratch. Here’s what we learned.
    - https://medium.grid.is/we-built-a-spreadsheet-engine-from-scratch-heres-what-we-learned-e4800ab9edf1
26. Spreadsheet Implementation Technology: Basics and Extensions
    - https://direct.mit.edu/books/monograph/3071/Spreadsheet-Implementation-TechnologyBasics-and
