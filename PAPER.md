# Paper

## Spreadsheet Engine

### Dependency Graph

When we think about spreadsheets, there are only minor differences between real programming and spreadsheet modeling. Instead of declaring program instructions that are executed sequentially, we build a spreadsheet model by defining a set of data elements that live in cells together with their mutual relationships. To maintain consistency and correctness, the spreadsheet engine must determine the order in which cells are evaluated. For this purpose, it maintains a dependency graph - a directed acyclic graph (DAG) where each node represents a single cell and each edge represents a dependency between two cells. In Timeline, this dependency graph is implemented as a bi-directional graph, where each node maintains a set of its dependencies (cells that this cell links to) and a set of its dependents (cells that link to this cell). During spreadsheet evaluation, the spreadsheet engine processes cells in two main phases - the build phase and the run phase. During the build phase, the engine constructs a new graph node for a specific cell and inserts it into the dependency graph. During the run phase, on the other hand, the engine traverses the dependency graph and evaluates cell formulas, producing a new spreadsheet state.

During the build phase, the engine inserts a new cell or updates an existing cell in the dependency graph. It parses the cell's formula, extracts its dependencies, constructs the graph node, inserts it into the dependency graph and updates all relevant dependencies and dependents to maintain consistency. Furthermore, it checks for any new cycles in the graph and deals with them accordingly. The `run` procedure, on the other hand, traverses the dependency graph, evaluates the cells' formulas, handles runtime errors and returns a new spreadsheet state.

### Dependency Graph Construction

In Timeline, whenever we define a new cell or update an existing cell, the engine performs the build phase on the changed cell. First, it parses the cell's formula, extracts the cell's dependencies and constructs a new graph node. This node is then inserted into the dependency graph. During this insertion (or possibly deletion), the graph edges need to be handled with care, as each new node can render some existing edges obsolete while introducing new dependencies. During insertion, the new node creates a new directed edge for each of its dependencies. During deletion, the graph traverses all the node's dependencies and removes this node from their dependents sets. Finally, the engine attempts to detect and resolve new topological cycles that this cell potentially creates.

In large spreadsheets, re-evaluating the entire spreadsheet after modifying a single cell can be computationally expensive. Although optimizations for evaluation primarily belong to the runtime topic, certain measures can be applied during the build phase to improve efficiency. More often than not, the dependency graph consists of several disconnected subgraphs, also called graph components. Since changes to a cell only affect the component in which the cell resides, re-evaluation can be restricted to that component only. In such cases, Timeline leverages its bi-directional dependency graph nature. After a cell is reconstructed, all of its dependents are traversed recursively and marked as dirty. If a cell is dirty, it discards its previously computed values and is re-evaluated from scratch in the next evaluation pass. This approach ensures efficient evaluation mostly in sparse spreadsheets containing hundreds or thousands of cells.

```ts
const parser = new Parser();

const buildCell = (cellId: CellId, formula: string) => {
    const { expression, depdendencies } = parser.parse(formula);

    const cellNode: GraphNode = {
        cellId,
        formula,
        expression,
        dependencies,
        dependents: new Set();
        dirty: false,
    };

    // add dependents to this cell
    for (const graphNode of graph.getNodes()) {
        if (graphNode.dependencies.has(cellId)) {
            cellNode.dependents.add(graphNode.id);
        }
    }

    // add this cell as dependent to all dependencies
    for (const dependency of cellNode.dependencies) {
        const dependencyNode = graph.get(dependency);
        dependencyNode.dependents.add(cellNode.id);
    }

    graph.add(cellNode);
    
    markDependentsAsDirty();
}
```

### Spreadsheet Evaluation

After the graph is constructed, evaluation takes place. In directed acyclic graphs, a topological ordering exists, which suggest evaluating cells following this order. In practice, however, the evaluation can begin from any arbitrary cell, as we will describe in this section.

The Timeline spreadsheet engine initiates the evaluation by selecting any arbitrary cell from the dependency graph. Without the loss of generality, let's assume that this cell has at least dependency that it references in its formula. Prior to evaluating this cell, the engine first evaluates all its dependencies. Once they are evaluated, their computed values are supplied to the runtime engine to evaluate the cell's formula and the cell is then marked as visited. Note that due to the recursive nature of the dependency evaluation, all dependencies, their dependencies, all the way to the subgraph level are evaluated and marked as visited appropriately. Then, the engine picks a new, non-visited cell from the dependency graph and starts the process over. Once there are no non-visited cells left, our algorithm finishes as all cells have already been processed.

```ts
const runtime = new Runtime();

// evaluates the entire dependency graph
const evaluate = () => {
    const cells = graph.getCells();
    const pending = new Set(cells);

    // evaluates a single cell and its dependencies
    const evaluateCell = (cellId: CellId) => {
        const cell = graph.get(cellId);

        const dependencyValues: Value[] = [];

        for (const dependency of cell.dependencies) {
            pending.delete(dependency);
            const dependencyValue = evaluateCell(dependency);
            dependencyValues.push(dependencyValue);
        }

        pending.delete(cellId);

        const cellValue = runtime.run(cell, dependencyValues);
        return cellValue;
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

### Extending the Model With Discrete Time

Timeline extends the spreadsheet paradigm with discrete time, which introduces new considerations for consistency and correctness across time steps. One of these considerations is dependency cycle detection and resolution. To reflect the addition of time and maintain consistency, several changes need to be made to the core logic of the spreadsheet engine.

In traditional spreadsheet systems, the notion of dependency cycles is quite straightforward to understand. If a set of cells reference each other in a way that together they form a directed cycle, they create a scenario that cannot be evaluated in a trivial way, since there is no origin to start the evaluation from. Modern spreadsheets provide various workarounds for this challenge. One example is iterative recalculation, which uses a finite amount of steps that the engine calculates to converge to a final value for each cell in the cycle. In Timeline, dependency cycles pose a challenge of a slightly different nature, since cells can now reference previous values, spanning their dependency edges through multiple layers of time.

If `A1` depends on `B2` and `B2` depends on `A1`, this naturally creates a cycle. However, if `A1` depends on `B1[-1]` instead of `B1`, the dependency edge spans from time step `t` to `t - 1`, breaking what would otherwise be a cycle. Interestingly enough, cycles can also  happen through different time steps if a single cell depends on its own previous value. This is also called self-referencing. If `A1` depends on `A1[-1]`, this dependency creates a cycle that cannot be evaluated reasonably. To deal with this problem, Timeline provides a dual-assignment syntax mechanism, where a cell can specify its value in the first time step, allowing subsequent time steps to safely access this value. If the formula of `A1` becomes `= 1 => A1[-1] + 1`, `A1` can safely access `A1[-1]`, since it has already been evaluated to `1` in the previous time step.

Adding discrete time to the spreadsheet also comes with some structural changes to the dependency graph itself. Instead of a single array of dependencies and a single array of dependents, each dependency graph node in Timeline holds two arrays for each directed edge - one for the current dependencies/dependents and one for previous dependencies/dependents. This is necessary in various scenarious, including the topological cycle detection. For instance, when evaluating a specific cell, Timeline only needs to evaluate the cell's current dependencies prior to evaluating the cell itself, since previous dependencies have already been evaluated in the previous time step. However, a cell cannot reference another cell's previous value (previous dependency) if the dependency does not have the default formula specified. Similarly, a cell cannot contain itself in the array of its previous dependencies if it does not have the default formula specified.

```ts

export type Dependencies = Set<CellId>;

export interface GraphNode {
    cellId: CellId;
    expression: Expression;
    dirty: boolean;
    // dependencies & dependents
    currDependencies: Dependencies;
    prevDependencies: Dependencies;
    currDependents: Dependencies;
    prevDependents: Dependencies;
}

const evaluateCell = (cellId: CellId) => {
    const cell = graph.get(cellId);

    const dependencyValues: Value[] = [];

    // we only need to evaluate current dependencies
    // since previous dependencies are already evaluated
    for (const dependency of cell.currDependencies) {
        pending.delete(dependency);
        const dependencyValue = evaluateCell(dependency);
        dependencyValues.push(dependencyValue);
    }

    pending.delete(cellId);

    return runtime.run(cell, dependencyValues);
}
```

### Parser & Runtime

Parser and Runtime lie at the very heart of any spreadsheet engine, since the dependency graph uses them in its core to parse and evaluate cell formulas. Whereas parser is responsible for validating the correctness of formulas and producing their structured, semantic representation, runtime is used to evaluate these validated structures to computed runtime values displayed in the UI.

#### Parser

The parser in Timeline is implemented as a recursive-descent parser built from the ground-up to ensure full control over the implementation and future modifications. The parser consists of a set of functions, each corresponding to a single grammar rule of the formula language. These functions call each other recursively to parse different parts of the expression, combining these subexpressions into a fully-formed Abstract Syntax Tree (AST). At the API level of the parser lies the `parse` function that accepts a single formula in a string format and produces a valid AST.

```ts
const parse = (formula: string): Expression => {
    tokens = tokenize(formula);
    return parseExpression();
}

const parseExpression = () => {
    return parseAdditiveExpression();
}

const parseAdditiveExpression = (): Expression => {
    let left: Expression = parseMultiplicative();

    while (isAddBinOp()) {
        const operator = next().value;
        const right = parseMultiplicative();

        left = createBinaryExpression(left, right, operator);
    }

    return left;
}
```

There are not much differences between traditional, well-known parsers and the parser Timeline implements. However, there is one interesting, non-trivial aspect of the Timeline parser that is worth mentioning, which are lambdas. Lambda is a user-defined, reusable function with a body (formula), a set of generic arguments and a unique identifier. Lambdas are used to simplify spreadsheet modeling, as they minimize the amount of duplicate formulas by putting them into a single, named, reusable function that can be called from multiple cell formulas. For instance, we can define a lambda called `POW2(x)` with the body of `= x * x` which calculates the generic argument called `x` to the power of two. Timeline handles lambdas at the parser level, simplifying runtime work. When a lambda is called within a formula, the parser replaces the generic arguments with the provided expressions, transforms them into a raw sub-formula string, instantiates a new parser object and parses the whole lambda body. Then, it inserts the parsed AST into the place where the lambda function was called.

It is worth to mention that Timeline also supports cell aliases, which are global identifiers referencing specific cells. These are handled similarly to lambda functions by replacing the alias by the cell reference.

#### Runtime

The runtime engine is responsible for traversing a valid AST and producing a single, computed runtime value. It starts at the root node of the AST, recursively traversing its children and evaluating them on the fly. Apart from traditional data types, such as numbers, booleans and string, the runtime also deals with null values and errors. These values are optimized in a way that they do not break expressions such as binary, unary, relational and logical expressions in order to avoid as many undefined spreadsheet states as possible.

```ts
const runExpression = (expression: Expression): Value => {
    switch (expression.type) {
        case NodeType.BinaryExpression:
            return runBinaryExpression(expression as BinaryExpression);
        // ...
    }
}

const runBinaryExpression = (expression: BinaryExpression): Value => {
    const { left, right, operator } = expression;

    const leftValue = runExpression(left);
    const rightValue = runExpression(right);

    switch (operator) {
        case "+":
            return createNumber(leftValue.value + rightValue.value);
        // ...
    }
}
```

As mentioned previously, prior to evaluating a cell, all of its dependencies are evaluated first. This is done in order for the runtime to be able to supply the dependency's computed value to the cell that is being evaluated. In order to do that, all of the computed dependency values are stored in a structure that is passed to the runtime together with the cell's AST. When the runtime comes across a cell reference in the AST, it retrieves its computed value and uses it during evaluation.

```ts
type DataContext = Map<CellId, Value[]>;

class Runtime {

    private dataContext: DataContext;

    public runExpression(expression: Expression, dataContext: DataContext) {
        this.dataContext = dataContext;
        
        switch (expression.type) {
            case NodeType.CellReference:
                return this.runCellReference(expression as CellReference);
            // ...
        }
    }

    private runCellReference(expression: CellReference) {
        const { cellId, step } = expression;
        return this.getDataContextValue(cellId, step);
    }

    private getDataContextValue(cellId: CellId, step: number) {
        return this.dataContext.get(cellId)[step];
    }
}
```