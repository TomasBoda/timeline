# Timeline

**Author**: Bc. Tomáš Boďa \
**Supervisor**: doc. Mgr. Tomáš Petříček, Ph.D.

Welcome to the official repository for the Timeline project.

## About

Timeline is a spreadsheet software that addresses limitations of conventional spreadsheet tools by extending the spreadsheet paradigm with built-in support for discrete time, allowing cells to reference their own values from previous time steps. This addition extends the spreadsheet with the third dimension of time, which allows developing a wider range of models using traditional spreadsheet computations. The addition of built-in discrete times allows modeling more complex domains inside the spreadsheet, namely financial models, trading strategies, physics simulations and agent-based simulations.

![demo-planetary-orbit](/public/assets/demo-planetary-orbit.png)

## Setup & Run

### Deployed Version

The easiest way to try out Timeline is to navigate to [timelinesheets.com](https://timelinesheets.com), where the project is deployed. Timeline is hosted on [Vercel](https://vercel.com/home) with working [Supabase](https://supabase.com) credentials set up for authentication and account management.

### Running Locally

To run the project locally, follow the below steps:

```sh
# install dependencies
npm install
# run the local dev server
npm run dev
# open http://localhost:3000
```

### Running Using Docker

To run the project using Docker, follow the below steps:

```sh
# build and run the Docker container
docker compose up --build
# open http://localhost:3000
```

## Repository Overview

This section provides basic information about the repository structure:

- `/app` - web application routes using a file-based routing system
- `/screens` - UI code and logic for all web application routes (screens)
- `/components` - shared UI components reused across the application
- `/core` - core spreadsheet logic, namely the spreadsheet engine and the rendering engine
    - `/core/spreadsheet-engine` - contains the whole spreadsheet engine logic
    - `/core/rendering-engine` - contains the whole rendering engine logic
- `/hooks` - reusable hooks that provide global shared application state
- `/api` - database API (both server/client) and the shared database model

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

## Demo Projects

Below is a list of links to demo projects created in Timeline:

- [The Boids Algorithm](https://timelinesheets.com/spreadsheet/c9b53ee9-0f1b-4d5d-a73e-19f0d201e204) - agent-based simulation of the Boids algorithm that models the flocking behavior of birds
- [Planetary Orbit](https://timelinesheets.com/spreadsheet/1fdc6e97-b1fd-4f49-9623-d885dd541199) - physics simulation of the orbit of planets in the Solar system
- [Moving Average Crossover](https://timelinesheets.com/spreadsheet/e653e57b-9ba9-463d-9f2b-44ddd5a426d3) - simulation of the Moving Average Crossover trading strategy
- [Flappy Bird](https://timelinesheets.com/spreadsheet/1187c0bd-fe59-4efd-9541-622f35587031) - playable Flappy Bird clone

## Database Schema

The database (Supabase, PostgreSQL) has the following schema.

```sql
create table public.users (
    id uuid not null default gen_random_uuid (),
    name text not null,
    email text not null,
    created_at timestamp with time zone not null default now(),
    role text not null default 'user'::text,
    onboarded boolean not null default false,
    tour boolean not null default false,
    constraint users_pkey primary key (id),
    constraint users_id_fkey foreign KEY (id) references auth.users (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;

create table public.projects (
    id uuid not null default gen_random_uuid (),
    title text not null,
    description text not null,
    data json not null,
    public boolean not null,
    created_at timestamp with time zone not null default now(),
    user_id uuid not null,
    updated_at timestamp with time zone not null default now(),
    constraint projects_pkey primary key (id),
    constraint projects_user_id_fkey foreign KEY (user_id) references auth.users (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;

create table public.datasets (
    id uuid not null default gen_random_uuid (),
    project_id uuid not null,
    title text not null,
    key text not null,
    data jsonb not null,
    created_at timestamp with time zone not null default now(),
    constraint datasets_pkey primary key (id),
    constraint datasets_project_id_fkey foreign KEY (project_id) references projects (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;
```
