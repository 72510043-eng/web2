# React Project Guide

## What is Vite?

`Vite` is a modern frontend build tool and development server.

- It serves your app using native ES modules in development.
- It starts very fast and updates changes instantly with hot module replacement (HMR).
- It bundles your app for production using an optimized build.
- It works with frameworks like React, Vue, Svelte, and plain JavaScript.

In this project, `npm run dev` launches Vite in development mode.

## React Code Flow in This Project

1. `index.html`
   - This is the HTML shell that the browser loads.
   - It contains `<div id="root"></div>` as the React mount point.
   - It includes the entry script: `<script type="module" src="src/main.jsx"></script>`.

2. `src/main.jsx`
   - This is the React app entry file.
   - It imports React, ReactDOM, `App`, and the global CSS.
   - It finds the DOM node with `document.getElementById('root')`.
   - It renders the React app into that node using `ReactDOM.createRoot(...).render(...)`.

3. `src/App.jsx`
   - This defines the `App` component.
   - It returns JSX to render the page content.
   - React converts the JSX into DOM elements and inserts them into `#root`.

4. `src/index.css`
   - This file contains base styles for the application.
   - It is imported once in `main.jsx`, so the styles apply globally.

## How to Start the React Project

From the project root (`c:\Users\Lenovo\Desktop\web 2`), run:

```bash
npm run dev
```

This command starts the Vite development server and opens the app on a local URL such as `http://localhost:5173/`.

## Alternative Commands

You can also run Vite directly with one of these commands:

```bash
npx vite
npx vite --host 0.0.0.0
npm exec vite -- --host 0.0.0.0
```

If you use another package manager and have it installed, you can use:

```bash
yarn dev
pnpm dev
```

## How to Stop the App

In the terminal where the server is running, press `Ctrl + C`.

If the terminal is closed, the app is already stopped.
