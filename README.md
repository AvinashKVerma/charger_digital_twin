# Charge Digital Twin

A small-scale project demonstrating a digital twin for charging stations. This document provides an overview of the project structure, libraries used, instructions to run the project, and design considerations.

---

## Libraries Used

The project is built using the following libraries:

### Core Dependencies

- **[Next.js](https://nextjs.org/)** `16.0.6` – React framework for server-side rendering and routing.
- **[React](https://reactjs.org/)** `19.2.0` – UI library for building interactive components.
- \*\*[React DOM](https://reactjs.org/docs/react-dom.html)`19.2.0` – Rendering React components to the DOM.

### Development Dependencies

- **[Tailwind CSS](https://tailwindcss.com/)** `^4` – Utility-first CSS framework for rapid UI development.
- **[@tailwindcss/postcss](https://www.npmjs.com/package/@tailwindcss/postcss)** `^4` – PostCSS plugin for Tailwind integration.
- **[Babel Plugin React Compiler](https://www.npmjs.com/package/babel-plugin-react-compiler)** `1.0.0` – For React compiler optimizations.
- **[ESLint](https://eslint.org/) `^9`** – Code linting tool to enforce best practices.
- **[ESLint Config Next](https://www.npmjs.com/package/eslint-config-next)** `16.0.6` – ESLint configuration for Next.js projects.

---

## Folder Structure

Folder structure for the project:

charge_digital_twin/
├─ public/ # Static assets like images, SVGs, icons
├─ src/
│ ├─ components/ # Reusable React components
│ │ └─ icons/ # SVG icons converted to React components
│ ├─ pages/ # Next.js pages (routes)
│ ├─ styles/ # Global CSS / Tailwind styles
│ └─ utils/ # Helper functions and utilities
├─ .eslintrc.js # ESLint configuration
├─ tailwind.config.js # Tailwind CSS configuration
├─ postcss.config.js # PostCSS configuration
├─ package.json # Project metadata and dependencies
└─ README.md # Project documentation

---

## How to Run the Project

1. **Install dependencies**

   ```bash
   npm install

    Run in development mode
   ```

npm run dev

Open http://localhost:3000

to view it in your browser.

Build for production

npm run build

Start production server

npm run start

Lint the project

    npm run lint

Assumptions

    The project assumes a modern browser environment with ES6+ support.

    React Compiler optimizations are applied where possible.

    Tailwind CSS is used extensively; minimal custom CSS.

    All icons and static assets are stored under public/ and components/icons/.

Design Challenges

    SVG to React Conversion: Converting all icons to reusable React components while keeping them customizable (size, color, mirror effects).

    Responsive Design: Ensuring the UI scales properly across devices with Tailwind’s utility classes.

    State Management: Lightweight approach without external state libraries; relies on React state and props.

    Performance Optimization: Using React Compiler and memoization where necessary to reduce re-renders.
