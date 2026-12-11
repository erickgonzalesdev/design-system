import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "non.geist";
import "non.geist/mono";
import "@/registry/default/globals.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
