import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/base.css";
import "./styles/aurel.css";
import "./styles/aurel-home.css";
import "./styles/aurel-nav.css";
import "./styles/aurel-pages.css";
import "./styles/aurel-motion.css";
import "./styles/aurel-luxury.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
