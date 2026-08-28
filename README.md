# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
# 3D Phone Configurator

An interactive 3D phone configurator built with React, TypeScript, Three.js, and React Three Fiber.

## Live Demo

[Open the 3D Phone Configurator](https://3d-phone-configurator.vercel.app/)

## GitHub

https://github.com/anilaashraf556-cpu/3d-phone-configurator

## Features

- Interactive 3D phone scene
- Rotate the phone by dragging
- Zoom in and out
- Change phone cover color
- Turn the phone screen on and off
- Screen turns black and the cover becomes grey when the screen is off
- Change screen theme colors
- Enable and disable automatic rotation
- Touch controls for mobile devices
- Responsive layout
- Reduced-motion fallback for accessibility

## Technologies

- React
- TypeScript
- Vite
- Three.js
- React Three Fiber
- React Three Drei

## Performance / FE-10 Note

The phone uses lightweight procedural 3D geometry instead of a large external 3D model file. This avoids adding a heavy GLB asset to the project.

The production build was tested with `npm run build`. The main JavaScript bundle is approximately 1.09 MB before gzip and approximately 299 KB after gzip. The larger bundle is mainly due to the Three.js and React Three Fiber libraries.

The 3D experience also supports a reduced-motion fallback so users who prefer reduced motion can receive a simpler static phone preview instead of the interactive 3D scene.

## What I Would Add With More Time

With more time, I would:

- Replace the procedural phone with a detailed optimized GLB model
- Add different phone models
- Add customizable cases and camera modules
- Add realistic screen UI
- Improve lighting and shadows
- Add more performance optimizations such as lazy loading and code splitting

## Development

Install dependencies:

```bash
npm install