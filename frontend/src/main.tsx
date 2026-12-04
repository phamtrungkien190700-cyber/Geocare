import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { DemoProvider } from "./contexts/DemoContext";
import { AppRoutes } from "./routes/AppRoutes";
import "./styles/base.css";
import "./styles/figma-layout.css";
import "./styles/interaction.css";
import "./styles/workspace.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <DemoProvider>
        <AppRoutes />
      </DemoProvider>
    </HashRouter>
  </StrictMode>,
);
