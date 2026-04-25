# Timeline

**Author**: Bc. Tomáš Boďa \
**Supervisor**: doc. Mgr. Tomáš Petříček, Ph.D.

Welcome to the official repository for the Timeline project.

## About

Timeline is a spreadsheet software that addresses limitations of conventional spreadsheet tools by extending the spreadsheet paradigm with built-in support for discrete time, allowing cells to reference their own values from previous time steps. This addition extends the spreadsheet with the third dimension of time, which allows developing a wider range of models using traditional spreadsheet computations. The addition of built-in discrete times allows modeling more complex domains inside the spreadsheet, namely financial models, trading strategies, physics simulations and agent-based simulations.

https://github.com/user-attachments/assets/7b7cd2da-c29f-4126-ac95-35407946643f

## Demo Projects

Below is a list of links to demo projects created in Timeline:

- [The Boids Algorithm](https://timelinesheets.com/spreadsheet/c9b53ee9-0f1b-4d5d-a73e-19f0d201e204) - agent-based simulation of the Boids algorithm that models the flocking behavior of birds
- [Planetary Orbit](https://timelinesheets.com/spreadsheet/1fdc6e97-b1fd-4f49-9623-d885dd541199) - physics simulation of the orbit of planets in the Solar system
- [Moving Average Crossover](https://timelinesheets.com/spreadsheet/e653e57b-9ba9-463d-9f2b-44ddd5a426d3) - simulation of the Moving Average Crossover trading strategy
- [Flappy Bird](https://timelinesheets.com/spreadsheet/1187c0bd-fe59-4efd-9541-622f35587031) - playable Flappy Bird clone

## Setup & Run

### Deployed Version

The easiest way to try out Timeline is to navigate to [timelinesheets.com](https://timelinesheets.com), where the project is deployed. Timeline is hosted on [Vercel](https://vercel.com/home) with working [Supabase](https://supabase.com) credentials set up for authentication and account management.

### Running Locally

To run the project locally, follow the below steps:

```sh
# clone the project
git clone https://github.com/TomasBoda/timeline.git
# navigate to the project root
cd timeline
# install dependencies
npm install
# run the local dev server
npm run dev
# open http://localhost:3000
```

### Running Using Docker

To run the project using Docker, follow the below steps:

```sh
# clone the project
git clone https://github.com/TomasBoda/timeline.git
# navigate to the project root
cd timeline
# build and run the Docker container
docker compose up --build
# open http://localhost:3000
```

## Documentation

The documentation is deployed on the `/docs` route and covers the most important features of Timeline together with video tutorials. You can access documentation on the deployed instance on [this link](https://timelinesheets.com/docs).

## Tests

To run unit tests for Timeline, use the prepared script:

```sh
npm run test
```

## Linting & Validation

To run formatting, linting and TypeScript validation, use the prepared scripts:

```sh
# formats all source code files
npm run format
# runs linter on source code files
npm run lint
# checks for errors and validates TypeScript
npm run validate
```
