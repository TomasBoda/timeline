# Timeline - Time-Aware Spreadsheet

**Author**: Bc. Tomáš Boďa \
**Supervisor**: Mgr. Tomáš Petříček, Ph.D.

Spreadsheets are often described as the most widely used programming systems [1] due to their direct and transparent approach for handling tabular data. However, their fundamentally two-dimensional structure limits their ability to express rich computations, such as analyses of historical data, time-aware physics simulations or other evolving systems.

The aim of this thesis is to design Timeline, a spreadsheet system that introduces the notion of discrete time into the spreadsheet paradigm. Timeline will extend the formula language with temporal references, enabling cells to evolve over time and access values from previous time steps. Its design may draw on synchronous dataflow languages [2] to structure computations over time as well as coeffect systems to statically determine and minimize the required historical state [3]. The student will evaluate the extension through a number of case studies that assess the applicability of the system in a wide range of problem domains, including physics simulations, financial modelling, agent-based modelling and the development of simple interactive games.

[1] Abraham, R., Burnett, M., & Erwig, M. (2009). Spreadsheet programming. In Wiley encyclopedia of computer science and engineering (pp. 2804–2810). John Wiley & Sons, Ltd. https://doi.org/10.1002/9780470050118.ecse415
[2] Benveniste, A., Caspi, P., Edwards, S. A., Halbwachs, N., Le Guernic, P., & De Simone, R. (2003). The synchronous languages 12 years later. Proceedings of the IEEE, 91(1), 64-83.
[3] Petricek, T., Orchard, D., & Mycroft, A. (2013, July). Coeffects: Unified static analysis of context-dependence. In International Colloquium on Automata, Languages, and Programming (pp. 385-397). Berlin, Heidelberg: Springer Berlin Heidelberg.

## Outline

1. Abstract
2. Introduction
3. Case Study
4. Built-in Time
5. Architecture
6. Spreadsheet Engine
7. Rendering Engine
8. Real-time Visualisation
9. Other Features
10. Case Studies
11. Limitations & Future Work
11. References

## Abstract

Spreadsheets are often described as the most widely used programming system due to their direct and transparent approach to working with tabular data. However, their fundamentally two-dimensional structure limits their ability to express rich computations, such as analyses of historical data, time-aware physics simulations, agent-based models or other evolving systems. In response to these limitations, this thesis presents Timeline, a spreadsheet software that introduces the dimension of discrete time into the spreadsheet paradigm. Timeline extends the formula language with temporal references, enabling cells to evolve over time and access and aggregate values from previous time steps. Using a set of case studies from various domains, this thesis shows that established programming techniques can be successfully adapted beyond their original domain, substantially increasing the expressive capabilities of spreadsheets without sacrificing their accessibility, ultimately providing a new approach to data modeling.

## Introduction

Spreadsheets are among the most widely used tools for various data modeling and analysis tasks due to their flexibility, accessibility and low barrier to entry. Spreadsheets offer a familiar interface based on a two-dimensional grid of cells organized into rows and columns, which makes them ideal for a broad range of applications, such as planning, budgeting, financial reporting, forecasting, inventory tracking, scheduling and project management across businesses, education, research and personal finance. However, their core structural simplicity also introduces some limitations, particularly when representing models that extend beyond two dimensions.

In recent years, several research efforts have explored ways to expand the capabilities of spreadsheets to address more complex computational needs. [Espalier](https://sdg.csail.mit.edu/project/espalier/) for instance introduces a novel paradigm that combines spreadsheet usability with SQL-like expressiveness, enabling users to build rich organizational applications while editing hierarchical structured data within a visual environment. [Netz](https://dl.acm.org/doi/10.1145/3191697.3214343) offers a live programming environment inspired by spreadsheets but enhanced with hierarchical cells and reusable custom functions, aiming to support application prototyping and scientific computing with greater expressiveness. Addressing the growing importance of real-time applications, a prototype [spreadsheet model for streaming data](https://dl.acm.org/doi/10.1145/2702123.2702587) demonstrates how users can stream and manipulate web-based data within a spreadsheet using temporal metadata and dynamic formulas. Last but not least, [this paper](https://ieeexplore.ieee.org/abstract/document/7476773) looks at spreadsheets from a broader perspective and treats them as a programming language, highlighting their liveliness, directness and ease of deployment, while surveying research directions in spreadsheet software engineering such as testing, refactoring and clone detection.

In this thesis, we focus on the idea of extending the traditional spreadsheet paradigm with discrete time as the third dimension of the spreadsheet. There are multiple domains where discrete time simulations are ubiquitous. These include physics simulations, agent-based modeling, financial markets analyses or trading strategy backtesting. Physics simulations often work with time, as they simulate the evolution and behavior of physics objects and the forces applied to them as time progresses. Quantitative traders often work with historical, timestamped asset price data to backtest various trading strategies. In terms of agent-based modeling scientists, they observe the emergent phenomena that arise over time based on the behavioral rules of the fundamental units of the simulation - agents. The typical approach to modeling time inside spreadsheets is to reserve one of the available dimensions (either rows or columns) for modeling the discrete time steps. However, reserving one of the two available dimensions for time leaves the spreadsheet with only one dimension for the other aspects of the model, eventually making it difficult to model even simpler domains. Due to the popularity of spreadsheet systems in various scientific fields, including those mentioned above, there is a strong motivation for directly supporting time-aware modeling inside the spreadsheet environment.

Timeline aims to provide a new approach to modeling time-aware simulations directly inside the spreadsheet environment. This is possible due to several fundamental architectural decisions. First and foremost, Timeline does not interfere with the traditional spreadsheet paradigm. This means that it is fully possible to create the same models as in traditional spreadsheets, such as [Microsoft Excel](https://www.microsoft.com/en/microsoft-365) or [Google Sheets](https://workspace.google.com/products/sheets), without using the time functionality at all. Secondly, Timeline needs a way to embed the notion of discrete time natively, without affecting the system's usability. For this purpose, each spreadsheet cell stores the history of its computed values for each discrete time step. Using a set of UI controls, the user can step back and forth through the simulation, computing the cells' new values and displaying them in the grid in real-time. Finally, the formula language offers extended syntax for referencing the previous values of cells in order to work with the historical data. This is possible using a simple indexing syntax, such as `B2[-5]`, `C5[-5:-10]` or `A5:A10[-10:-20]`. The first example retrives the fifth last historical value of cell `B2`, the second example retrieves an array of historical values of cell `C5` and the last example retrives a three-dimensional range of historical values of a range of cells. Thanks to these additions, Timeline offers a new spreadsheet system that makes it possible to create time-aware, dynamic simulations that evolve in real-time.

In conclusion, this paper makes the following contributions:

- identification of gaps in traditional spreadsheet modeling
- design and implementation of a time-extended spreadsheet model and system
- demonstration of the system's benefits through a series of case studies

Apart from these contributions, the system offers additional features commonly found in modern spreadsheet systems in order to make it fully usable on a wide range of applications. These include importing custom datasets, defining cell aliases and reusable lambda functions, basic cell styling and formatting and plotting dynamic graphs. Apart from the spreadsheet features, the system supports exporting and importing spreadsheet projects, authentication, saving projects to the cloud and comprehensive web-based documentation. All of these features will be introduced later in this paper.

## Case Study

Before diving into the core concepts and implementation details, let us showcase Timeline on a representative case study that highlights the benefits of our system. This case study represents a simple physics simulation that simulates the firing of projectiles (cannonballs) in a two-dimensional space. The case study introduces an arbitrary number of projectiles that are fired from a specific location in a two-dimensional environment. Each projectile is fired at a certain angle and with a certain speed. The environment uses basic physics laws, such as gravity and air resistance, which make the projectiles slow down and eventually fall onto the ground, generating a skewed curve trajectory of their flight. Although the position of each projectile at a specific point in time can be represented using an analytical formula, adding air resistance to the model requires building the simulation in a progressive manner, as the velocities of the projectiles need to be updated iteratively, every time step. Due to these reasons, analytical approach to this problem is not sufficient. Timeline allows running the simulation step by step, calculating each new cell value from its previous values. This allows us to capture these changes natively inside the spreadsheet environment.

First and foremost, we define a set of global constants.

- gravity `G` equals `= 9.81`
- air resistance `AR` equals `= 0.05`

![projectiles-01](/public/thesis/projectiles-01.png)

Then, we define a table of three projectiles together with their initial `x` and `y` positions, launch angles and speeds:

- the `x` position `X_POS` equals `= 0` for all projectiles
- the `y` position `Y_POS` equals `= 100` for all projectiles
- the launch angle `ANGLE` equals `= 15` for all projectiles
- the launch speed `SPEED` equals `= 300`, `= 350` and `= 400` respectively

![projectiles-02](/public/thesis/projectiles-02.png)

Based on the projectiles' initial positions, launch angles and speeds, we can define their initial `x` and `y` velocities using basic trigonometry:

- the `x` velocity `X_VEL` equals `= SPEED * COS(RADIANS(ANGLE))`
- the `y` velocity `Y_VEL` equals `= SPEED * SIN(RADIANS(ANGLE))`

![projectiles-03](/public/thesis/projectiles-03.png)

For handling air resistance, we define two new `x` and `y` drag variables for each projectile:

- the `x` drag `X_DRAG` equals `= -AR * X_VEL`
- the `y` drag `Y_DRAG` equals `= -AR * Y_VEL`

![projectiles-04](/public/thesis/projectiles-04.png)

In each new time step, we need to update the `X_VEL` and `Y_VEL` cells, which are then used to update the projectiles' `X_POS` and `Y_POS` values:

- `X_VEL` is updated as `=> X_VEL[-1] + X_DRAG` where `X_VEL[-1]` denotes the value of `X_VEL` at the previous time step
- `Y_VEL` is updated as `=> Y_VEL[-1] + Y_DRAG - G` where `Y_VEL[-1]` denotes the value of `Y_VEL` at the previous time step

Finally, we update the projectiles' `X_POS` and `Y_POS` cells using the updated velocities as follows:

- `X_POS` is updated as `=> X_POS[-1] + X_VEL` where `X_POS[-1]` denotes the value of `X_POS` at the previous time step
- `Y_POS` is updated as `=> Y_POS[-1] + Y_VEL` where `Y_POS[-1]` denotes the value of `Y_POS` at the previous time step

Now that the projectiles are correctly modelled using a set of simple physics laws, we can step through time and observe how their properties, namely the `x` and `y` positions, evolve over time. However, it is difficult to determine whether our simulation works correctly by reading these numerical properties. Fortunately, Timeline provides data visualisation capabilities to render the data in our spreadsheet cells onto dynamic graphs. More about data visualisation will be explained in later sections.

![projectiles-05](/public/thesis/projectiles-05.png)

After plotting the trajectory graphs, we can observe that the projectiles fly through the air and their trajectories resemble a skewed curve. This skewness is the result of applying air resistance to their motion. Moreover, the launch speeds of the projectiles affect how far on the `x` axis the projectiles land. We can conclude that our simulation works as we expected.

## Built-in Time

The core innovation of Timeline is the integration of discrete time as a native feature of the spreadsheet. This addition introduces several fundamental changes to how cells and references behave and how they are interpreted. In Timeline, cells hold the history of their previous values for each point in time. As we step through time, each cells computes its value and appendeds it to its history state. This addition allows us to reference not only current cells, but also their previous values at any point in time. In practical terms, this is achieved by adding the ability to specify the index of the previous value of a cell we want to reference.

### Time-Aware Cells

In order to reference a previous value of a cell, we can specify a numeric index to its history state. The index must be a negative number that represents the number of steps to go back in history starting from the current step. This numeric index is enclosed by brackets directly after specifying the cell reference.

- `B2` references the current value of `B2`, just like in conventional spreadsheets
- `B2[-1]` references the previous value of `B2`
- `B2[-5]` references the fifth last previous value of `B2`
- `B2[-RANDBETWEEN(5, 10)]` computes a random time index between `-5` and `-10`

If the index spans beyond the current time step (e.g. `-10` when the current time step is `5`), a pre-defined default value is used instead of an error.

### Time-Aware Ranges

Just as we are able to reference the previous value of a single cell, we can also reference previous values of an entire cell range using the same syntax. For instance, `B1:B5[-5]` references the cell range `B1:B5`, but it takes the fifth last previous value of each cell in that range. Furthermore, we can reference a range of previous values of a single cell using two indexes. For instance, `B2[-2:-5]` references the second, third, fourth and fifth previous values of cell `B2`. Last but not least, we can combine these two approaches to reference a three-dimensional range of values. For instance, `B2:B5[-2:-5]` references the range `B2:B5` and for each cell in that range, it retrieves the second, third, fourth and fifth previous values, resulting in an array of 16 values - 4 for all cells in the range multiplied by 4 historical values for each cell.

### Self-References

With the introduction of time-aware references naturally comes the question of what happens if a cell attempts to calculate its new value based on its own previous value. In an intuitive sense, this creates an infinite cycle and the cell cannot be evaluated trivially. There are several ways how to handle this problem and in this section, we will explain how Timeline handles this situation.

When a cell attempts to reference its own previous state, Timeline raises an error and the cell is not evaluated. However, Timeline provides a way to deal with this issue using a language construct called the dual-assignment syntax. In Timeline, each cell can have either one or two formulas. If only one formula is provided, it is treated as the primary formula. If two formulas are provided, the first one is treated as the default formula, whereas the second one is treated as the primary formula. The default formula is evaluated only in the first time step of the simulation, whereas in all subsequent time steps, the primary formula is used for evaluation.

If a cell wants to reference its own previous state, it must provide a default formula, which is used as the base value for which the new values are generated for. For demonstration, let the formula of `A1` be `= 1 => A1[-1] + 1`. In the first time step, `A1` is evaluated to `1` using its default formula. In the next step, `A1` attempts to retrieve its previous value, and since this previous value is already computed, this access is safe to perform. Therefore, in the second time step, `A1` will evaluate to `1 + 1`, which is `2`. In the next time step, `A2` will be evaluated to `2 + 1` which is `3`. In this example, we created a simple counter that starts at `1` and is incremented by `1` in each new time step.

### Topological Cycles

In simple terms, a spreadsheet can be understood as a directed dependency graph, where each node represents a single cell and each directed edge represents the dependencies of this node. Although spreadsheet dependency graphs are meant to be acyclic, cycles are a very common problem and need to be handled with care. In Timeline, the notion of cycles is even trickier, since the dependency egdes can go through different time steps, making the graph more complicated.

If `A1` references `B2` and `B2` references `A1`, this scenario cannot be evaluated reasonably and results in an error of a single cell from the dependency cycle in order to break it. However, this cycle can be broken explicitly by using an edge that goes from a node in one time step to a node in a different time step. For instance, if `A1` references `B2` and `B2` references `A1[-1]`, this scenario can be easily evaluated, since `B2` uses a value that has already been evaluated before. This is because the cycle is no longer a cycle, since `A1` and `A1[-1]` are in abstract terms two different nodes.

With the introduction of built-in time, there are several such nuances that are handled explicitely by the spreadsheet evaluation engine. More on these special cases in the later sections of this paper.

## Architecture

## Spreadsheet Engine

When we think about spreadsheets, there are only minor differences between real programming and spreadsheet modeling. Instead of declaring program instructions that are executed sequentially, we build a spreadsheet model by defining a set of data elements that live in cells together with their mutual relationships. To maintain consistency and correctness, the spreadsheet engine must determine the order in which cells are evaluated. For this purpose, it maintains a dependency graph - a directed acyclic graph (DAG) where each node represents a single cell and each edge represents a dependency between two cells. During evaluation, the spreadsheet engine traverses the dependency graph and computes cell values on the fly.

### Dependency Graph

The dependency graph in Timeline is a directed, bi-directional graph, where each node represents a single cell and each edge represents a dependency between two cells. The bi-directional nature of the graph means that apart from storing a set of dependencies, each node also maintains a set of its dependents - cells that reference this node. Moreover, instead of storing only a generic sets of dependencies and dependents, we divide them into two sets, one for the current dependencies/dependents and one for the previous dependencies/dependents. This later helps us tackle various scenarious, such as invalid access to previous values. Below is the structure of a dependency graph node in Timeline.

```ts
interface GraphNode {
    cellId: CellId;
    values: Value[];
    dirty: boolean;
    primaryExpression: Expression;
    defaultExpression?: Expression;
    parserError?: string;
    currDependencies: GraphNodeDependencies;
    prevDependencies: GraphNodeDependencies;
    currDependents: GraphNodeDependencies;
    prevDependents: GraphNodeDependencies;
}
```

The dependency graph is represented as a map with cell IDs as keys and graph nodes as values.

```ts
type DependencyGraph = Map<CellId, GraphNode>;
```

### Graph Construction

Whenever we define a new cell or update an existing cell, the spreadsheet engine constructs a new node and inserts it into the dependency graph. First, it parses the cell formula and extracts the cell's dependencies. During node insertion or deletion, the graph edges needs to be handled with proper care, as each graph reconstruction may render some existing edges obsolete while introducing new dependencies. During insertion, the new node creates an edge for all of its dependencies as well as adds this node to the list of dependents for each dependency. During deletion, the graph traverses all the node's dependencies and removes it from the set of their dependents.

```ts
const parser = new Parser();

const buildCellNode = (cellId: CellId, formula: string) => {
    const { primaryFormula, defaultFormula } = parseFormula(formula);

    const parsedPrimaryFormula = parser.parse(primaryFormula);

    const node: GraphNode = {
        cellId,
        values: [],
        dirty: false,
        primaryExpression: parsedPrimaryExpression.expression,
        currDependencies: parsedPrimaryFormula.currDependencies,
        prevDependencies: parsedPrimaryFormula.prevDependencies,
        currDependents: new Set(),
        prevDependents: new Set(),
    }

    if (defaultFormula) {
        const parsedDefaultFormula = parser.parse(defaultFormula);

        node.defaultExpression = parsedDefaultFormula.expression;
        node.currDependencies = node.currDependencies.union(parsedDefaultFormula.currDependencies);
        node.prevDependencies = node.prevDependencies.union(parsedDefaultFormula.prevDependencies);
    }

    generateCellNodeDependents(node);
    generateCellNodeDependencyDependents(node);

    graph.add(cellId, node);

    markDirtyDependents(cellId);
}
```

The `generateCellNodeDependents` function loops through all graph nodes, checks the set of their dependencies and if it contains our cell, we add it as dependents to our cell.

```ts
const generateCellNodeDependents = (cellNode: GraphNode) => {
    const { cellId } = cellNode;

    for (const graphNode of GRAPH.getGraph().values()) {
        if (graphNode.currDependencies.has(cellId)) {
            cellNode.currDependents.add(graphNode.cellId);
        }

        if (graphNode.prevDependencies.has(cellId)) {
            cellNode.prevDependents.add(graphNode.cellId);
        }

        if (graphNode.cellId !== cellId) {
            graphNode.currDependents.delete(cellId);
            graphNode.prevDependents.delete(cellId);
        }
    }
};
```

The `generateCellNodeDependencyDependents` function loops through our cell's current and previous dependencies and adds our cell to the sets of their dependents.

```ts
const generateCellNodeDependencyDependents = (cellNode: GraphNode) => {
    const { cellId } = cellNode;

    for (const currDependency of cellNode.currDependencies) {
        const graphNode = GRAPH.get(currDependency);
        if (!graphNode) continue;
        graphNode.currDependents.add(cellId);
    }

    for (const prevDependency of cellNode.prevDependencies) {
        const graphNode = GRAPH.get(prevDependency);
        if (!graphNode) continue;
        graphNode.prevDependents.add(cellId);
    }
};
```

In large spreadsheets, re-evaluating the entire spreadsheet after modifying a single cell may be computationally expensive. Altough optimization for evaluation belong primarily to the runtime and evaluation topic, certain measures can be applied during the build phase to improve efficiency. More specifically, if a cell gets reconstructed, we only need to reevaluate those cells that reference this cell in their formulas. Therefore, we recursively traverse all the cell's dependents, their dependents and so on and mark all of these cells as dirty. If a cell is dirty, it discards its previously computed values and is re-evaluated from scratch in the next evaluation pass. This approach ensures efficient evaluation in large spreadsheets with hundreds to thousands of cells.

```ts
const markDirtyDependents = (cellId: CellId) => {
    const queue: CellId[] = [cellId];
    const visited = new Set<CellId>([cellId]);
    let head = 0;

    while (head < queue.length) {
        const currentCellId = queue[head++];
        const cellNode = GRAPH.get(currentCellId);
        if (!cellNode) continue;

        if (currentCellId !== cellId) {
            cellNode.dirty = true;
        }

        for (const dependent of cellNode.currDependents) {
            if (dependent !== cellId && !visited.has(dependent)) {
                visited.add(dependent);
                queue.push(dependent);
            }
        }
    }
};
```

### Graph Evaluation

After the dependency graph is constructed and cell formulas are parsed, evaluation takes place. In directed acyclic graphs, a topological ordering exists which determines the order in which cells need to be evaluated so that all dependencies of a cell are evaluated prior to evaluating that cell. This ensures correctness and consistency. One approach we could take is to generate this topological ordering from the dependency graph and evaluate cells following this ordering. However, Timeline employs a slightly different technique.

The spreadsheet engine start the evaluation by selecting any arbitrary cell from the dependency graph. Without the loss of generality, let's assume that this cell has at least one dependency. Prior to evaluating our cell, the engine first evaluates all of the cell's dependencies and stores their computed values. This evaluation is recursive, so all dependencies of the dependencies are evaluated as well, until there are no more dependencies to evaluate. Then, the engine evaluates our cell's formula using the computed values of its dependencies and marks this cell as visited. Finally, the engine picks a new, non-visited cell from the dependency graph and starts this process over. If there are no more non-visited cells in the dependency graph, the evaluation finishes.

```ts
const runtime = new Runtime();

const evaluate = (step: number) => {
    const cells = graph.getCells();
    const pending = new Set(cells);

    const evaluateCell = (cellId: CellId) => {
        const cell = graph.get(cellId);

        const dependencyValues: Value[] = [];

        for (const dependency of cell.dependencies) {
            pending.delete(dependency);
            const dependencyValue = evaluateCell(dependency);
            dependencyValues.push(dependencyValue);
        }

        pending.delete(cellId);

        if (cellNode.dirty || cell.values.length <= step) {
            cellNode.dirty = false;
            const value = runtime.run(cell, step, dependencyValues);
            cell.values.push(value);
        }

        return cell.values[step];
    }

    const values: Value[] = [];

    while (!pending.empty()) {
        const cellId = pending.next();
        const value = evaluateCell(cellId);
        values.push(value);
    }

    return values;
}
```

During evaluation, if a cell is dirty or if its value has not been computed yet, we evaluate it. Otherwise we return the already computed value of this cell.

### Time & History

With the introduction of discrete time, each cell needs to hold a history of their previous computed values. In Timeline, these values are stored directly inside the dependency graph nodes. First, the cells start with empty history states. When the graph is evaluated, each cell computes its value and appends it to their history. This repeats when the user steps forward through time. When going back in time, the cells return their previously cached values from their history. If a cell is dirty from graph construction, it clears its history state before computing or retrieving any values.

In Timeline, there are two types of cells - constant and stateful. Stateful cells are cells that store their entire history state, whereas constant cells only keep up to two values in their history. This is because constant cells do not reference any other cells in their formulas as well as only use constant expressions. For instance, a cell with formula `10 * 2 - 5` doesn't need to be recomputed in every time step. These cells only require up to two computations, one for the potential default formula and one for the primary formula. To retrieve a cell's value at a specific point in time, Timeline uses the following logic.

```ts
const get: = (cellId: CellId, step: number): Value | undefined => {
    const type = GRAPH.get(cellId)?.type;
    if (!type) return undefined;

    switch (type) {
        case "constant":
            return values.get(cellId)?.values[1] ?? values.get(cellId)?.values[0];
        case "stateful":
            return values.get(cellId)?.values[step];
    }
};
```

To determine whether a cell is constant or not, the spreadsheet engine flattens the cell's expression AST, checks whether it contains only constant AST nodes and classifies the cell accordingly.

```ts
const getFlatAST = (expression: Expression) => {
    const queue: Expression[] = [expression];
    const nodes: Expression[] = [];

    while (queue.length > 0) {
        const expression = queue.shift();
        if (!expression) continue;

        nodes.push(expression);

        switch (expression.type) {
            case NodeType.BinaryExpression: {
                const binaryExpression = expression as BinaryExpression;
                queue.push(binaryExpression.left);
                queue.push(binaryExpression.right);
                break;
            }
            // ...
        }
    }

    return nodes;
};

const constantNodeTypes = [
    NodeType.BinaryExpression,
    NodeType.UnaryExpression,
    NodeType.RelationalExpression,
    NodeType.NumericLiteral,
    NodeType.BooleanLiteral,
    NodeType.StringLiteral,
];

const isCellConstant = (expression: Expression) => {
    const flatAST = getFlatAST(expression);

    const isConstant = flatAST.every((node) =>
        constantNodeTypes.includes(node.type),
    );

    return isConstant;
};
```

### Topological Cycles

In traditional spreadsheet systems, the notion of dependency cycles is quite straightforward to understand. If a set of cells reference each other in a way that together they form a directed cycle, they create a scenario that cannot be evaluated in a trivial way, since there is no origin to start the evaluation from. Modern spreadsheets provide various workarounds for this challenge. One example is iterative recalculation, which uses a finite amount of steps that the engine calculates to converge to a final value for each cell in the cycle. In Timeline, dependency cycles pose a challenge of a slightly different nature, since cells can now reference previous values, spanning their dependency edges through multiple layers of time.

If `A1` depends on `B2` and `B2` depends on `A1`, this naturally creates a cycle. However, if `A1` depends on `B1[-1]` instead of `B1`, the dependency edge spans from time step `t` to `t - 1`, breaking what would otherwise be a cycle. Interestingly enough, cycles can also happen across time steps, if a single cell depends on its own previous value. This is also called self-referencing. If `A1` depends on `A1[-1]`, this dependency creates a cycle that cannot be evaluated reasonably. To deal with this problem, Timeline provides a dual-assignment syntax mechanism, where a cell can specify its value in the first time step, allowing subsequent time steps to safely access this value. If the formula of `A1` becomes `= 1 => A1[-1] + 1`, `A1` can safely access `A1[-1]`, since it has already been evaluated to `1` in the previous time step.

In Timeline, the cycle detection mechanism is triggered during graph construction, i.e. when a cell gets inserted, updated or removed from the dependency graph. The engine traverses the graph and attempts to find a cycle path. If such path exists, the graph is split into two subsets of nodes - nodes that are part of the cycle, and the rest. During evaluation, only nodes that are not part of a topological cycle are evaluated. Afterwards, an erronous value is appended to the history state of all nodes that are part of a cycle. This error is then displayed to the user inside the spreadsheet grid interface.

```ts
private getDependencyCyclePath(): CellId[] {
    const visited = new Set<CellId>();

    for (const [nodeCellId] of this.graph) {
        if (visited.has(nodeCellId)) continue;

        const stack: CellId[] = [];
        const stackSet = new Set<CellId>();

        const visit = (cellId: CellId): CellId[] => {
            const node = this.graph.get(cellId);
            if (!node) return [];

            visited.add(cellId);
            stack.push(cellId);
            stackSet.add(cellId);

            const deps = new Set(node.currDependencies);

            for (const dep of deps) {
                if (!this.graph.get(dep)) continue;

                if (stackSet.has(dep)) {
                    const startIndex = stack.indexOf(dep);
                    return [...stack.slice(startIndex), dep];
                }

                const result = visit(dep);
                if (result) return result;
            }

            stack.pop();
            stackSet.delete(cellId);

            return [];
        };

        const result = visit(nodeCellId);
        if (result) return result;
    }

    return [];
}
```

## Rendering Engine

The spreadsheet rendering engine in Timeline is responsible for rendering a grid of cells of arbitrary dimensions in the browser with heavy focus on speed and performance. For the purposes of this thesis, we decided to provide our own implementation of the underlying rendering engine to provide full customization support tailored to our use cases and further modifications. Let us briefly explain the motivation behind this decision.

### Motivation

In today's JavaScript and React ecosystem, there are various libraries focused on DOM virtualisation, performance optimisation or even production-ready spreadsheet rendering engines. First and foremost, there is an open-source library called [React Grid](https://github.com/silevis/reactgrid) which provides a spreadsheet grid component for React with a rich set of Excel-like functionality such as cell styling, copy/paste options, resizing of rows and columns, etc. Some similar libraries also include [JSpreadsheet](https://jspreadsheet.com/) and [React Spreadsheet](https://github.com/iddan/react-spreadsheet), which are fairly performant and provide a set of basic spreadsheet capabilities for users. Apart from these production-ready spreadsheet libraries, there are several low-level libraries that provide pure DOM virtualisation, such as [React Virtualized](https://github.com/bvaughn/react-virtualized) or [React Window](https://github.com/bvaughn/react-window). These libraries handle DOM optimisations, so that only visible content is truly rendered and DOM elements are reused, optimizing performance and load time.

Before implementing our own rendering engine, we have investigated several of these tools to see if we could utilise them for the spreadsheet rendering engine in Timeline. As far as the production-ready spreadsheet grid libraries are concerned, we have found these to not suite our use cases, since it was difficult to adjust them to the needs of the built-in time in Timeline. We needed full, low-level control of the underlying components, which these often don't provide or are difficult to manage. As far as the DOM virtualisation libraries are concerned, we were able to make them work quite easily. However, they come with some pitfalls that we couldn't manage to find workarounds for. These were mostly some special rendering bugs or performance issues. Due to these reasons, we decided to implement the underlying spreadsheet rendering engine with DOM virtualization from the ground-up, which results in a smooth and seamless experience.

### Architecture

At the architectural level, there are several layers to a virtualized spreadsheet grid. Each layer aims to optimize the performance in order to handle an arbitrary number of cells without affecting performace.

#### Naive Approach

In an intuitive sense, a spreadsheet is a simple grid of cells rendered onto the DOM. To create this grid, we could naively loop through all rows and columns and render a `div` element for each cell onto the container. However, we have found that with larger numbers of cells, it takes several seconds for the browser to load and render this grid, only to discover that scrolling and interacting with it is even less performant and introduces heavy lagging. This is naturally not the correct way to implement a performant, generalized spreadsheet rendering engine and several fundamental changes needed to be made to its core inner implementation.

#### Virtualized Grid

The first fundamental optimization we did was to render only the set of cells visible inside the viewport. This is also called virtualization and is one of the most important optimization as it limits the total number of rendered cells at each point in time to a constant amount, limited by the screen dimensions. In terms of implementation, we divided the grid into a set of panels, each holding a subset of cells and each having roughly the size of the viewport. Then, we render only the panels that intersect with our screen viewport. In this way, at most four panels are rendered at all times. This approach is much more performant than the naive implementation, but could still be optimized further.

#### Canvases

The second fundamental optimization is how we represent cells in the DOM. In most real-world spreadsheets, the majority of cells are empty (not holding any formula or value). Therefore, we do not need to render a `div` element for each cell in the grid, since re-rendering DOM elements is quite expensive. Instead, we could represents the grid in a way that it mimics a real spreadsheet grid, but limits the number of DOM elements rendered to it. For these reasons, we represent the grid panels using `canvas` elements. Each canvas paints vertical and horizontal lines representing the row and column dividers, mimicking the look of a spreadsheet grid while rendering only one HTML element per panel. This massively reduces rendering time and improves scrolling smoothness.

#### Cells

To further improve the performance of the spreadsheet rendering engine, we render only the cells that hold a formula or a value, since we want to display this value in the grid. In technical terms, every time a cell is created, we create a `div` element for it and place it on top of the virtualized grid with absolute positioning, exactly where it belongs. In this way, only used cells are rendered, minimizing rendering time and generally optimizing performance. Similarly to the virtualization of the grid panels, if a cell is not visible in the viewport, we can skip its rendering altogether, reducing the total number of rendered cells only to the viewport dimensions.

### Technical Details

#### Virtualized Spreadsheet

The spreadsheet grid virtualization is implemented in the `spreadsheet.virtualized.tsx` component, whose main goal is to capture the current scroll position inside the spreadsheet grid container and calculate the visible canvases and cells which need to be rendered. Based on the current `x` and `y` scroll position, it calculates the row/column index of the top-left canvas as well as the bottom-right canvas. Then it loops through all visible canvases, from the top-left canvas indexes to the bottom-right canvas indexes, and generates an array of canvases visible inside the viewport that the engine needs to render. In this calculation, we need to be extra careful to not depend on total spreadsheet dimensions and looping through them, as it would slow down performance rapidly.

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

Then, we loop through all visible canvases and render them onto the spreadsheet container.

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

As far as cells are concerned, we can employ the same mechanism to render only the subset of cells that are visible in the viewport. First, we calculate the visible range of cells in the viewport.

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

#### Canvases

The `spreadsheet.canvas.tsx` component is responsible for rendering a single `canvas` element representing one panel of the spreadsheet grid. It accepts the row and column indexes as props, calculates the CSS `top`, `left`, `width` and `height` properties, draws colored row/columns divider lines onto the canvas and renders it onto the spreadsheet container.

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

The main purpose of the `spreadsheet.wrapper.tsx` component is to render additional, spreadsheet-related components and logic on top of the virtualized spreadsheet. Under the hood, it uses the virtualized spreadsheet and builds on top of it by extending it with cell selection, highlighting cell references or rendering the left row and top column indicators.

```tsx
const { Selection } = useSelection();
const { Reference } = useReference();

...

<VirtualizedSpreadsheet {...props}>
    <Indicators />
    <Selection />
    <Reference />
</VirtualizedSpreadsheet>
```

This component further handles `onMouseDown`, `onMouseMove` and `onMouseUp` functions that update the `useSelection` hook to capture user cell selection.

## Real-time Visualisation

With any data processing or modeling tool, visualisations are essential for observing and examining the results. This is especially true for spreadsheets and most modern spreadsheet interfaces offer advanced tools for plotting charts based on the data stored in cells. In Timeline, the introduction of discrete time allows users to model real-time simulations, which opens doors for new possibilites in terms of data visualisation. Due to these new capabilities, we have brainstormed several ways how to approach data visualisation in Timeline and we have converged to a solution that combines the formula language with graphs, allowing the user to define and plot graphs directly inside the spreadsheet cells.

### Compost.js

[Compost.js](https://compostjs.github.io/compost/) is a data visualisation library for Node.js that lets users compose data visualisations using a relatively small number of basic primitives. The library follows the functional programming pattern, where each function accepts a graph object, modifies it and produces a new graph object. The following piece of code produces a basic bar chart of UK political parties and their election results.

```ts
import { compost } from "compostjs";

const barChart = compost.axes(
    "left bottom",
    compost.scaleY(
        s.continuous(0, 410),
        compost.overlay(
            elections.map(e =>
                compost.padding(0, 10, 0, 10, compost.fillColor(e.color, compost.column(e.party, e.y17)))
            )
        )
    )
);

compost.render("graph", barChart)
```

The functional approach of the Compost.js library is a great match for spreadsheet integration, as it follows the same principles as the spreadsheet formula language. Each formula is an expression, usually a set of nested function calls. As Compost.js produces graph objects as a set of nested function calls, the idea of using Compost.js function directly inside cell formulas is very appealing. The idea is simple - provide a new set of functions to the formula language that directly copy functions from the Compost.js library. Each of these functions produces a graph object. The user can select a cell that is evaluated to a graph datatype and render this Compost.js graph inside the Timeline UI. In this way, data visualisation becomes a built-in part of the formula language itself, allowing to mix data with graphs natively and offering the user full control over their visualisations.

### The Graph Datatype

To integrate Compost.js into the formula language, we extend the spreadsheet engine with a new datatype called `Shape`. The `Shape` datatype is a generic graph object that internally holds the Compost.js graph data. The formula language is further extended by a set of functions that directly copy the names and arguments of the functions provided by Compost.js.

In Compost.js, we create a simple line chart by calling the `line` function with a set of points:

```ts
import { compost } from "compostjs";

const lineChart = c.line([[0, 0], [1, 5], [2, 3], [3, 4]])
c.render("graph", lineChart)
```

In Timeline, we can do the same directly inside the cell formulas:

```
= LINE(POINT(0, 0), POINT(1, 5), POINT(2, 3), POINT(3, 4))
```

Internally, the `LINE` function calls the Compost.js `line` function to generate the graph data, which is stored into the internal runtime value of the cell.

```ts
export const line = ({ args }: FuncProps): Value => {
    const points = parseArgs(args, ValueType.Point);

    const compostPoints = points.map((point) => [
        point.value.x,
        point.value.y,
    ]);

    const graph = c.line(compostPoints) as ShapeType;
    return createShape(graph, "LINE");
};
```

## Other Features

## Case Studies

The following sections provide four case studies modelled in Timeline in order to showcase its capabilities on real-world examples. The first case study is a physics simulation representing the solar system, where planets orbit around the sun. The second case study is a simulation of a trading strategy called Moving Average Crossover, which uses real historical Bitcoin price data. The third case study is an agent-based simulation of the Boids algorithm which models bird flocking. The fourth case study is a fully playable Flappy Bird game clone.

### Planetary Orbit

Planetary orbit is a physics simulation that models the orbit of the planets in the solar system around the Sun. It uses real astronomical units as well as measurements about the planets' masses, distances from the sun, orbit speeds etc. For simplification, this model simulates only the first four planets (Mercury, Venus, Earth and Mars) and the Sun.

First, we define global constants for the simulation:

- astronomical unit `AU` which equals `= 149.6 * POWER(10, 6) * 1000`
- gravity `G` which equals `= 6.67428 * POWER(10, -11)`
- scale `S` (in pixels), which equals `= 200 / AU`
- timestep `T` (speed of the orbit), which equals `= 60 * 60 * 24`

Using the default formula, we define the starting `X_POS` and `Y_POS`, `X_VEL` and `Y_VEL` properties for each of the planets. These values are real astronomical measurements and will not be used in our description of the model for simplification. For instance, when we state that `X_POS` equals `= SOMETHING`, it is safe to assume that in the real model it equals `= X_POS_INIT => SOMETHING`.

In high-level terms, what we want to do is to calculate the forces that the Sun poses on the planets, which makes them orbit. Therefore, we need to calculate the distances of the planets from the sun, use them to model the forces the Sun has on the planets and based on these forces update the planets' `x` and `y` velocities. Finally, we update their `x` and `y` positions based on these velocities. Let's start by calculating their distances and angles.

- the `x` distance from the sun `X_DIST` equals `= X_SUN - X_POS`
- the `y` distance from the sun `Y_DIST` equals `= Y_SUN - Y_POS`
- real distance from the sun `DIST` equals `= SQRT(X_DIST * X_DIST + Y_DIST * Y_DIST)`
- planet's angle `THETA` equals `= ATAN(Y_DIST, X_DIST)`

Now, let's calculate the force.

- the overall force `FORCE` equals `= G * MASS * SUN_MASS / (DIST * DIST)`
- the `x` force `X_FORCE` equals `= COS(THETA) * FORCE`
- the `y` force `Y_FORCE` equals `= SIN(THETA) * FORCE`

Finally, we can calculate the planets' velocities and update their positions accordingly.

- the `x` velocity `X_VEL` equals `= X_VEL[-1] + X_FORCE / MASS * T`
- the `y` velocity `Y_VEL` equals `= Y_VEL[-1] + Y_FORCE / MASS * T`
- the `x` position `X_POS` equals `= X_POS[-1] + X_VEL * T`
- the `y` position `Y_POS` equals `= Y_POS[-1] + Y_VEL * T`

When we plot the simulation, we can see the planets properly aligned at their starting positions.

![planets-graph-01](/public/thesis/planets-graph-01.png)

As we step through time, we can see them orbiting correctly at different rates.

![planets-graph-02](/public/thesis/planets-graph-02.png)

### Moving Average Crossover

Moving Average Crossover is a widely used rule-based trading strategy in quantitative finance. It relies on the interaction between two moving averages of different length, typically a short-term moving average and a long-term moving average, to generate trading signals. When the short-term moving average crosses above the long-term moving average, it produces a bullish signal, often interpreted as the beginning of an upward price trend and a potential buying opportunity. Conversely, when the short-term moving average crosses below the long-term moving average, it generates a bearish signal, suggesting weakening momentum and a possible selling or exit point. The underlying rationale of the strategy is grounded in trend-following principles - by smoothing price data over time, moving averages help filter out short-term market noise and highlight sustained directional movements. Despite its simplicity and widespread adoption in algorithmic trading, the strategy is sensitive to parameter selection and may produce false signals in sideways or highly volatile markets, which can reduce profitability due to transaction costs and whipsaw effects. Consequently, researchers often evaluate moving average crossover strategies using historical backtesting to assess their statistical and economic significance.

The approach of historical backtesting is exactly what we tried to achieve in this case study. Since trading strategies rely heavily on time-based datasets, this was an ideal use case for Timeline. First, we needed to find and import real historical price data to Timeline. For this purpose, we chose a dataset of Bitcoin's historical prices, where each entry represents a single day and the Bitcoin's price that day. In order to use this dataset directly inside a cell, we used the built-in `DATASET(NAME, KEY)` function that Timeline provides, which enables us to import a `.csv` dataset into the spreadsheet and retrieve data from a single column using its header key.

To model the moving average crossover strategy itself, we started by defining the slow and fast moving averages:

- the price `PRICE` equals `= DATASET("btc", "price")`
- the fast moving average `MAFAST` equals `= AVERAGE(PRICE[:-5])`
- the slow moving average `MASLOW` equals `= AVERAGE(PRICE[:-20])`

The signal is modeled by simple rules that work upon our slow and fast moving averages. If the fast moving average crosses over the slow moving average, we enter the `1` signal. On the contrary, if the fast moving average crosses below the slow moving average, we enter the `-1` signal. Otherwise we enter the `0` signal, where we neither buy nor sell.

- the signal `SIGNAL` equals `= IF(AND(MAFAST > MASLOW, MAFAST[-1] <= MASLOW[-1]), 1, IF(AND(MAFAST < MASLOW, MAFAST[-1] >= MASLOW[-1]), -1, 0))`

The position variable represents the current market exposure of the strategy, that is whether the strategy is holding the asset, not holding it or potentially short selling it. If the position is `1`, the asset is held, whereas if the position is `0`, the strategy exits the market.

- the position `POSITION` equals `= 0 => IF(SIGNAL == 1, 1, IF(SIGNAL == -1, 0, POSITION[-1]))`

Finally, we model the P&L (Profit and Loss), which represents the financial result of the trading strategy over a given period, i.e. the gains and losses generated from holding the position in the asset. In the context of the moving average crossover strategy, P&L measures how much the strategy earns or loses depending on whether it holds the asset when prices change.

- the P&L `PL` equals `= POSITION * (PRICE - PRICE[-1])`

Finally, we define our equity, which represents the total value of our trading portfolio over time, reflecting the cumulative effect of the strategy's profits and losses.

- the equity `EQUITY` equals `= 0 => EQUITY[-1] + PL`

To visualise our trading strategy and see how it performs, we plot two graphs:

1. a multi-line chart of the current price (black), the slow moving average (red) and the fast moving average (green)
2. a multi-line chart of the current price (black) and our total equity (blue)

Based on whether the equity is above or below the price line, we can see whether our strategy performs well or poorly.

![trading-graph-01](/public/thesis/trading-graph-01.png)

As we can observe from our graph, around the 210th time step, our equity is around twice the value of the current price, which means that our strategy is working.

### Boids Algorithm

#### Agent-based Modeling

Agent-based modeling is a simulation technique used in many scientific fields to model and understand complex simulations. In an agent-based model, a system is modeled using a set of autonomous entities called agents. An agent represents a fundamental meaningful unit of a system, such as a person in an epidemic or a bird in a flock. Each agent individually assesses the current situation, both of itself as well as of other agents and makes decisions based on a set of defined rules. It’s important to note that agent-based modeling is more of a mindset than a technology. The main idea behind it is to describe a system from the perspective of its constituent units. If we can assess and understand the behaviour of a fundamental unit of the system, we can define the model or structure of this unit, generate a set of these units and let their behaviour and interaction among themselves determine the outcome of the simulation. The advantage of such models is their simplicity in terms of understanding and implementation. However, even a simple agent-based model can portray complex behavioral patterns and provide insights into the dynamics of the system that it emulates.

#### Boids Algorithm

Boids is an algorithm developed by Craig Reynolds in 1986 used to simulate the flocking behaviour of birds. It is an artificial life program, which studies the emergent behaviour of birds and how they flock. The complexity of Boids arises from the interaction of individual boids adhering to a set of simple rules, which state the following:

- **Separation** - Each boid steers away from other boids in their close proximity.
- **Cohesion** - Each boid flies towards the average position of local flockmates in their visual range.
- **Alignment** - Each boids tries to match the vector (speed and direction) of other boids in their visual range.

In our case study, we used the agent-based modeling technique for defining the behaviour of individual boids to observe the emergent collective behaviour of the flock. First, we created a table for the boids, each with the `x` and `y` poisitions, `x` and `y` velocities, and `x` and `y` values for all of the three flocking rules - separation, cohesion and alignment. The rules have the following logic:

- **Separation** - We sum the differences between our boid's `x` and `y` positions and the `x` and `y` positions of boids in close proximity, divide it by the total number of boids in close proximity and multiply it by the avoid factor (`0.05`)
- **Cohesion** - We sum the `x` and `y` positions of boids within the visual range, divide it by the total number of boids within the visual range and multiply it by the centering factor (`0.0005`)
- **Alignment** - We sum the `x` and `y` velocities of boids within the visual range, divide it by the total number of boids within the visual range and multiply it by the matching factor (`0.05`)

![boids-table](/public/thesis/boids-boids-table.png)

In order to model these three rules, we need to calculate the distances of each boid to all other boids. In this way, for each boid, we can retrieve a list of boids within their visual range as well as in their close proximity. For this purpose, we created a distance matrix, where each cell represents the distance between the two boids of the corresponding row and column. The distance function is modeled as `SQRT((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y1))`. Based on this distance matrix, we created the visual range matrix, where we compare the distance between the two corresponding boids and put `1` if they are in their mutual visual range, `0` otherwise. We do the same for the close proximity matrix.

![distance-matrix](/public/thesis/boids-distance-matrix.png)

![visual-range-matrix](/public/thesis/boids-visual-range-matrix.png)

![close-proximity-matrix](/public/thesis/boids-close-proximity-matrix.png)

Then, we created a few more similar matrices that retrieve the `x` and `y` positions and `x` and `y` velocities for each boid that is within the visual range or in close proximity of our boid, so that we can work with these values to model the three rules for each boid.

For separation, we sum the `x` and `y` velocities of all boids in close proximity and multiply it by the avoid factor.

![boids-separation](/public/thesis/boids-separation-table.png)

For cohesion, we sum the `x` and `y` positions of all boids within the visual range, divide it by the total number of boids within the visual range and multiply it by the centering factor.

![boids-cohesion](/public/thesis/boids-cohesion-table.png)

For alignment, we sum the `x` and `y` velocities of all boids within the visual range, divide it by the total number of boids within the visual range and multiply it by the matching factor.

![boids-alignment](/public/thesis/boids-alignment-table.png)

Then, we update the boid's `x` and `y` velocities by the following formulas:

- `X_VEL` becomes `= RAND_VEL() => X_VEL[-1] + X_SEPARATION + X_COHESION + X_ALIGNMENT`
- `Y_VEL` becomes `= RAND_VEL() => Y_VEL[-1] + Y_SEPARATION + Y_COHESION + Y_ALIGNMENT`

Finally, we update the boid's `x` and `y` positions by the following formulas:

- `X_POS` becomes `= RAND_POS() => X_POS[-1] + X_VEL`
- `Y_POS` becomes `= RAND_POS() => Y_POS[-1] + Y_VEL`

When we plot the graphs and run the simulation, we can observe that at first, the boids are spawned at random positions, but as the simulation progresses, they form flocks which merge together as time passes.

![boids-graph-01](/public/thesis/boids-graph-01.png)

![boids-graph-02](/public/thesis/boids-graph-02.png)

![boids-graph-03](/public/thesis/boids-graph-03.png)

Using Timeline and its built-in time engine, we can model real-time, dynamic agent-based simulations.

### Flappy Bird

The last case study presents a fully playable Flappy Bird clone created directly inside the spreadsheet. It leverages all advantages of Timeline, combining them into a fully interactive simulation.

Flappy bird is a mobile game developed in 2013 by a Vietnamese video game artist Dong Nguyen. It is a side-scroller game where the player controls a bird with the goal to jump through a series of pipes without hitting them. The bird is dragged down by gravity and jumps when the user taps the screen, while the pipes move from left to right in an infinite manner.

In Timeline, creating the Flappy Bird game is possible thanks to the built-in discrete time, which serves as the main game loop. First, we create a table of three pairs of pipes. In each pair, there is the top and the bottom pipe with a gap between them that serves as the window for the bird to pass through. In each time step, we update the pipe's `x` position so that it moves from right to left in a continuous manner. If the pipe goes out of the viewport, it is relocated to the opposite end of the screen. This creates an effect that mimics an infinite number of pipes in the game. Moreover, we update the pipe's gap position during the relocation, so that each new pipe gets a new, randomly placed gap on the vertical axis.

Since the movement of the game is modeled using the pipes, the bird stays on the same `x` position during the course of the game. However, its `y` position is affected by gravity and jumping. The gravity logic is straightforward, as it uses the most basic physics rules for this. To make the bird jump on user interaction, we needed to find a way for the spreadsheet to react to user actions. For this purpose, similarly to the dynamic data visualisations, we decided to embedd this functionality to the formulas directly. Timeline provides two new functions - `KEYPRESS` and `KEYHOLD` which react to keyboard events when the simulation is playing. The `KEYPRESS(KEY)` function returns true only once per user's key press event. In order to trigger it again, the user needs to first release the key before pressing it again. The `KEYHOLD(KEY)` function returns true for each time step the user holds the pressed key. For this purpose, we use the `KEYPRESS` function in the bird's velocity cell to set the velocity to a jump when the `A` key is pressed.

Moreover, for each pipe, we check the collision of the bird with the corresponding pipe. We do this by comparing the rectangles of the pipes with the rectangle of the bird. If the bird intersects with any of the pipes, the game finishes.

For the game graphics, we could have used simple rectangles. However, we decided to go one step further and implement custom sprites into the data visualisation engine. The formula language now supports the `IMAGE` function, which takes the image's URL and draws it onto the graph.

Upon opening up the graph sidebar, we see the initial state of the game.

![game-graph-01](/public/thesis/game-graph-01.png)

After hitting the play button and interacting with the game by pressing the `A` key, we can play the game, control the bird and jump through the pipes.

![game-graph-02](/public/thesis/game-graph-02.png)

After intersecting with any of the pipes, the simulation resets to step `0` and start over.

Using just the simple addition of the time dimension to the spreadsheet paradigm together with some minor changes, such as the `KEYPRESS` function and the dynamic graphing library, we are not only able to create more complex, dynamic models and simulation, but even simple, interactive games, with just a few tens of cells in the spreadsheet.

## Limitations & Future Work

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
