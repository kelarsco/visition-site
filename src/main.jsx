import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/pages.css";
import "./styles/app.css";

// Production uses real URLs (/solutions, /about ...). The preview build keeps routing in memory.
const Router = import.meta.env.VITE_ROUTER === "memory" ? MemoryRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router><App /></Router>
  </React.StrictMode>
);
