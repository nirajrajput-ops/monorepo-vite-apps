import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { buildId } from "./pendo-build";
import "./index.css";

// Boot Novus by Pendo once, as an anonymous visitor. The SDK reuses a previously
// stored visitor ID when one exists.
pendo.initialize({
  buildId,
  visitor: {
    id: "",
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
