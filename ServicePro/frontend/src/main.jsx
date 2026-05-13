// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

import "./index.css";

/* ===================================================== */
/* 🌍 GLOBAL SETUP */
/* ===================================================== */

// Optional: attach app-wide globals (debugging, env, etc)
if (import.meta.env.DEV) {
  console.log("🚀 ServicePro running in development");
}

/* ===================================================== */
/* 🚀 APP MOUNT */
/* ===================================================== */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);