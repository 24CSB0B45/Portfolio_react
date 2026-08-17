# Interactive Multi-Page Portfolio (React)

Assignment 2 for my full-stack web dev course. This takes the static
HTML/CSS portfolio from Assignment 1 and rebuilds it as a React SPA with
client-side routing, component composition, and interactive state —
still no backend, that's a later assignment.

## Setup / Run

```bash
npm install
npm run dev       # start the dev server (Vite, http://localhost:5173)
npm run build     # production build -> dist/
npm run preview   # serve the production build locally
```

Node 18+ recommended.

## Component Tree

```
App (ThemeProvider, BrowserRouter)
└── Layout                      — shared chrome, rendered once per route
    ├── Navbar                  — NavLinks, theme toggle, mobile menu
    ├── <Outlet />               — the routed page
    │   ├── Home                — loading-simulation, hero
    │   ├── About                — About text + Skills
    │   │   └── Skills           — renders a list of skill pills
    │   ├── Projects             — maps src/data/projects.js
    │   │   └── ProjectCard      — one card per project (per-instance state)
    │   │       └── TechStack    — renders that project's tech-tag list
    │   ├── ProjectDetail        — /projects/:projectId, reads useParams
    │   │   └── TechStack        — reused here too
    │   ├── Contact               — contact info + ContactForm
    │   │   └── ContactForm       — controlled inputs, validation
    │   └── NotFound              — catch-all (path="*")
    └── Footer
```

### State-lifting decisions

- **Theme (light/dark).** Lifted all the way to `ThemeContext`
  (`src/context/ThemeContext.jsx`), not just to `App`. The assignment
  spec allows either props or Context for this one; I picked Context
  because the toggle button lives in `Navbar` (inside `Layout`, a
  sibling of the routed pages) while the `data-theme` attribute needs
  to apply globally to `<html>` — threading that through props would
  mean passing `theme`/`setTheme` through `Layout` into `Navbar` for no
  real benefit. Every other piece of state in the app is deliberately
  kept local instead of hoisted, to keep the prop-drilling requirement
  and the Context requirement clearly separate.
- **Project data → prop drilling (2 levels).** `Projects` (page) reads
  `src/data/projects.js` and spreads each project object as props onto
  `ProjectCard` (child). `ProjectCard` then forwards just the
  `techStack` slice of that data down to `TechStack` (grandchild),
  which is the only component that actually renders it. `ProjectDetail`
  reuses `TechStack` the same way.
- **"View Details" toggle.** Kept as local `useState` inside
  `ProjectCard` itself — each card is a separate component instance, so
  each has its own `showDetails` flag. Verified this is properly scoped
  (not shared) by expanding one card and confirming the others stay
  collapsed.
- **Contact form.** `formData` and `errors` are local state in
  `ContactForm`; there's no reason for any other component to know
  about half-typed form input, so it isn't lifted anywhere.

## useEffect Hooks

1. **`Home.jsx` — loading simulation.** Empty-dependency-array effect
   that starts a `setTimeout` on mount to fake a ~1s load, flips
   `isLoading` to `false` when it fires, and clears the timer on
   unmount. Needed to satisfy the "brief loading sequence on mount"
   requirement without a real network request.
2. **`ThemeContext.jsx` — theme persistence.** Effect keyed on
   `[theme]` that writes the current theme to `localStorage` and sets
   `data-theme` on `<html>` every time the theme changes. The *initial*
   read from `localStorage` happens separately, via a lazy `useState`
   initializer (`getInitialTheme`), so the correct theme is picked
   before the first paint instead of flashing the default and then
   correcting itself in an effect.
3. **`Navbar.jsx` — responsive nav cleanup.** Adds a
   `window.addEventListener('resize', ...)` on mount to auto-close the
   mobile hamburger menu if the viewport is widened past the mobile
   breakpoint, and removes that listener in the cleanup function.
   Necessary because effects that subscribe to a DOM event must clean
   up or they leak a listener (and a reference to a stale closure) on
   every remount.

## Routing

- `/`  → redirects to `/Home`
- `/Home`, `/about`, `/projects`, `/contact` — top-level pages
- `/projects/:projectId` — dynamic detail route, resolved via
  `useParams` against `src/data/projects.js`; an unknown id renders an
  inline "not found" message with a link back to `/projects` rather
  than the global 404 page
- `*` — catch-all 404 page with a link back to `/Home`
- All in-app navigation uses `<Link>` / `<NavLink>`, so there are no
  full page reloads.

## Known Limitations (carried over / new)

- Contact form has no backend — submitting just validates, shows a
  success message, and resets the fields client-side. Real submission
  is coming once the backend part of the course is reached.
- Live Demo links only exist for Synapse, same as Assignment 1.
- The `/projects/:projectId` "not found" state and the global 404 page
  are intentionally different components — the former keeps you inside
  the Projects context, the latter is the generic catch-all.

## AI Assistance

Portions of this project were developed with AI assistance  —
specifically for code snippets and documentation syntax. All
architectural decisions, component structure, and logic were reviewed
and written/verified by me.
