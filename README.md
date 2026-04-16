# Timeline

**Author**: Bc. Tomáš Boďa \
**Supervisor**: doc. Mgr. Tomáš Petříček, Ph.D.

Welcome to the official repository for the Timeline project.

## About

Timeline is a spreadsheet software that addresses limitations of conventional spreadsheet tools by extending the spreadsheet paradigm with built-in support for discrete time, allowing cells to reference their own values from previous time steps. This addition extends the spreadsheet with the third dimension of time, which allows developing a wider range of models using traditional spreadsheet computations. The addition of built-in discrete times allows modeling more complex domains inside the spreadsheet, namely financial models, trading strategies, physics simulations and agent-based simulations.

## How to run

To run the project locally, follow the below steps:

```sh
# clone the project
git clone https://github.com/TomasBoda/timeline.git
# navigate to the project root
cd timeline
# install dependencies
npm install
# run the local server
npm run dev
```

## Demo Projects

Below is a list of demo projects created in Timeline:

- [The Boids Algorithm](https://timelinesheets.com/spreadsheet/c9b53ee9-0f1b-4d5d-a73e-19f0d201e204)
- [Planetary Orbit](https://timelinesheets.com/spreadsheet/1fdc6e97-b1fd-4f49-9623-d885dd541199)
- [Flappy Bird](https://timelinesheets.com/spreadsheet/1187c0bd-fe59-4efd-9541-622f35587031)
- [Moving Average Crossover](https://timelinesheets.com/spreadsheet/e653e57b-9ba9-463d-9f2b-44ddd5a426d3)

## Tests

To run the unit test suite, run `npm run test` from the project root inside your terminal.
