# Social Net

A social network client with user profiles, following and authentication.

Built with React 19, TypeScript and Redux, with a [backend](https://github.com/alexbrilevski/social-net-backend) on Express and MongoDB. The client covers classic patterns that are still common in production codebases: class components, higher-order components, `connect` and hand-written reducers.

## Features

- **Authentication:** login and logout, with a captcha after repeated failed attempts
- **Profiles:** view any user, edit your own details, contacts and status, upload a photo
- **Users:** paginated list with follow and unfollow
- **Messages and posts:** UI prototypes that keep data in the Redux store only

## Tech stack

| Area | Tools |
|---|---|
| UI | React 19, TypeScript, CSS Modules |
| State | Redux, Redux Thunk, Reselect |
| Forms | Redux Form |
| Routing | React Router 5 |
| HTTP | Axios |
| Testing | Vitest |
| Tooling | Vite, ESLint, Yarn |

## Implementation notes

- Actions, thunks and API responses are typed, including generic result codes.
- Profile and Messages pages are loaded on demand through a `withSuspense` higher-order component.
- Unhandled request errors are caught globally and shown in a snackbar.
- Tests cover the reducers and the auth and users thunks.

## Getting started

You need Node.js 24 or newer, Yarn 4 and MongoDB.

The app works with its own REST API, built with Express and MongoDB: [social-net-backend](https://github.com/alexbrilevski/social-net-backend). Start it first by following its README, so that it runs on `http://localhost:5000`. Then add demo users from the backend folder:

```bash
yarn seed
```

Start the client:

```bash
yarn install
yarn dev
```

Open `http://localhost:3000` and sign in as `demo1@example.com` with the password `demo-password`.

The API address is set in `src/api/api.ts`.

## Scripts

| Command | Description |
|---|---|
| `yarn dev` | Start the development server |
| `yarn build` | Check types and build for production |
| `yarn preview` | Preview the production build |
| `yarn test` | Run tests in watch mode |
| `yarn lint` | Run ESLint |

## Project structure

```
src/
  api/          Axios instance and API modules
  components/   shared components and higher-order components
  models/       shared types
  pages/        Profile, Users, Messages, SignIn
  store/        reducers, thunks, selectors and their tests
  utils/        helpers and form validators
```
