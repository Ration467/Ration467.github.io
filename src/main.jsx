import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
import "./hero-liquid.css";
import "./sections-unified.css";
import "./project-art-unified.css";
import "./paint-integration.css";
import "./skills-canvas.css";
import "./site-rays.css";
import "./mobile-experience.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
