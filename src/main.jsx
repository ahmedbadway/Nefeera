import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
// Imported for its side effect: syncs data-theme and theme-color on load.
import "./utils/UseTheme.js";
import "./styles/Global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
