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

```text
charge_digital_twin/
├─ public/                 # Static assets like images, SVGs, icons
├─ src/
│  ├─ components/          # Reusable React components
│  │  └─ icons/            # SVG icons converted to React components
│  ├─ pages/               # Next.js pages (routes)
│  ├─ styles/              # Global CSS / Tailwind styles
│  └─ utils/               # Helper functions and utilities
├─ .eslintrc.js            # ESLint configuration
├─ tailwind.config.js      # Tailwind CSS configuration
├─ postcss.config.js       # PostCSS configuration
├─ package.json            # Project metadata and dependencies
└─ README.md               # Project documentation

How to Run the Project

    Install dependencies

npm install

    Run in development mode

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

Design & Architecture Approach

    Component-based Design: Modular and reusable components for icons, sidebar, navbar, and main layout.

    Next.js App Router: Utilized for server-side rendering and routing.

    Font Strategy: Google Fonts loaded as CSS variables for consistent typography across the app.

    State Management: Lightweight, relying on React useState and props without external libraries.

    Performance Optimization: React Compiler and memoization used where necessary to reduce re-renders.

    SVG Conversion & Styling: All icons converted to React components with customizable props (size, color, mirroring). This project is styling-heavy, with careful design of layouts, backgrounds, gradients, and typography to achieve the desired visual fidelity.

Design Challenges

    SVG to React Conversion: Ensuring icons are reusable and customizable.

    Performance Optimization: Balancing interactivity with minimal re-renders.

    State Propagation: Keeping state local and avoiding over-complication with global stores.

    Styling Complexity: Heavy use of Tailwind for precise UI designs, gradients, and layered backgrounds.

Time Spent

Approximately 48 hours to develop the project, including setup, layout, component creation, styling, and testing.
```
