# Timeline Sheets - Spreadsheet with Built-in Time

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

Spreadsheets are often described as the most widely used programming systems in the world, mostly due to their transparent and accessible approach to handling two-dimensional, tabular data. However, their fundamentally two-dimensional structure limits their ability to express rich computations such as analyses of historical data, time-aware simulations and interactive, evolving systems. Building upon these limitations, this thesis presents Timeline, a spreadsheet system that provides an abstraction layer of discrete time into the spreadsheet paradigm. Timeline extends the formula language with temporal references, enabling cells to access values from previous time steps. Although this extension appears modest, it reveals a broader insight - a wide range of advanced programming language concepts can be directly applied in the spreadsheet setting. The design and implementation of the core evaluation engine draws on synchronous dataflow languages to structure computations over time, coeffect systems to statically determine and minimize the required historical state and functional reactive programming to support interactive behaviour. Using Timeline, it is possible to model dynamic analyses of historical data, time-aware physics simulations and even simple interactive games directly inside the spreadsheet. All in all, this work shows that established programming language techniques can be successfully adapted beyond their original domain, substantially increasing the expressive capabilities of spreadsheets without sacrificing their accessibility.
