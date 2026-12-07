import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import { App } from "./App";
import "./styles.css";

const root = document.getElementById("root")!;

// The production page is prerendered; the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);

// Links to the previous site used hash routes such as #/projects.
const oldRoutes: Record<string, string> = {
  "#/projects": "#projects",
  "#/experience": "#experience",
  "#/education": "#education",
  "#/contact": "#contact",
};
const section = oldRoutes[location.hash.replace(/\/$/, "")];
if (section) location.replace(section);
else if (location.hash.startsWith("#/"))
  history.replaceState(null, "", location.pathname);
