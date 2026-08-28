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

### Lighthouse Mobile Test

I also tested the deployed website using Chrome Lighthouse with a mobile device simulation.

* **Performance:** 50/100
* **Accessibility:** 100/100
* **First Contentful Paint:** 3.3 s
* **Largest Contentful Paint:** 3.5 s
* **Total Blocking Time:** 3.43 s
* **Cumulative Layout Shift:** 0
* **Speed Index:** 5.6 s
* **Total network payload:** approximately 301 KiB

The main performance cost comes from the JavaScript required for the Three.js and React Three Fiber 3D experience. Lighthouse identified JavaScript execution and unused JavaScript as the main areas for improvement.

For future optimization, I would lazy-load the 3D experience, use code splitting, and further reduce the JavaScript required during the initial page load.


## What I Would Add With More Time

With more time, I would:

- Replace the procedural phone with a detailed optimized GLB model
- Add different phone models
- Add customizable cases and camera modules
- Add realistic screen UI
- Improve lighting and shadows
- Add more performance optimizations such as lazy loading and code splitting

## Development

Run the development server:

npm run dev

Build the project for production:

npm run build

The production build completes successfully with no TypeScript or build errors.