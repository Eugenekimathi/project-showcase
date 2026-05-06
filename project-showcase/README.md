# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



# Personal Project Showcase

A React application that allows users to view, add, and search through personal development projects. Built as part of the Moringa School software engineering bootcamp.

---

## Live Features

- **View Projects** — displays a list of projects on the landing page
- **Add Projects** — a form to dynamically add new projects with title, description and category
- **Search Projects** — filters the project list in real time as you type
- **Responsive Design** — works across different screen sizes

---

## Tech Stack

- React
- JavaScript (ES6+)
- CSS Modules
- Vite

---

## Component Overview

| Component | Responsibility |
|---|---|
| `App.jsx` | Owns all state — projects, searchTerm |
| `Header.jsx` | Displays the app title |
| `SearchBar.jsx` | Controlled input for filtering projects |
| `ProjectForm.jsx` | Form with title, description and category inputs |
| `ProjectList.jsx` | Renders the filtered list of ProjectCards |
| `ProjectCard.jsx` | Displays individual project details |
| `Footer.jsx` | Footer with copyright info |

---

## State Management

All state is managed in `App.jsx` using React's `useState` hook and passed down as props:

- `projects` — array of all added projects
- `searchTerm` — current value of the search input
- `addProject()` — function passed to `ProjectForm` to add new projects
- `filteredProjects` — computed from `projects` filtered by `searchTerm`

---

## Getting Started

### 1. Clone the repository

git clone https://github.com/Eugenekimathi/project-showcase.git
cd project-showcase
```
```bash
### 2. Install dependencies
```

````bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

### 4. Open in browser

```
http://localhost:5173
```

---

## How to Use

**Adding a project:**
1. Fill in the Project Title, Description and Category fields
2. Click **Add Project**
3. The new project appears in the list instantly

**Searching projects:**
1. Type in the search bar
2. The list filters in real time based on the project title

---

## Author

**Eugene Kimathi**
GitHub: [github.com/Eugenekimathi](https://github.com/Eugenekimathi)

---

*Built at Moringa School — Nairobi, Kenya — 2026*