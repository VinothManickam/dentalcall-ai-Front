import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import DoctorDashboard from "./DoctorDashboard";

import "./App.css";

const isDoctorPage = window.location.pathname.startsWith("/doctor");

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {isDoctorPage ? <DoctorDashboard /> : <App />}
  </React.StrictMode>
);