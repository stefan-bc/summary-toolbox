import { hydrateRoot, createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "./index.css";
import App from "./App.jsx";

const root = document.getElementById("root"), app = <App page={root.dataset.page} />;
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app); // "npm run dev" has nothing prerendered
