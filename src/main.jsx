import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // design tokens + glass utility now live here directly
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);