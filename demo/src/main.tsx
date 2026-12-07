import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "non.geist";
import "non.geist/mono";
import "@hci/css";
import "./demo.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
