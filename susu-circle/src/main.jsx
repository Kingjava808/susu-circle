
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { GroupsProvider } from "./Context/GroupsContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <GroupsProvider>
        <App />
      </GroupsProvider>
    </BrowserRouter>
  </StrictMode>
);

