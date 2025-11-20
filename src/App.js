import React, { useState } from "react";
import Landing from "./Pages/Landing.js";
import Login from "./Pages/Login.js";
import Dashboard from "./Pages/Dashboard.js";

export default function App() {
  const [page, setPage] = useState("landing");

  const handleLogout = () => {
    setPage("landing");
  };

  return React.createElement(
    React.Fragment,
    null,

    page === "landing"
      ? React.createElement(Landing, {
          goToLogin: () => setPage("login"),
        })
      : null,

    page === "login"
      ? React.createElement(Login, {
          onNavigate: setPage,
        })
      : null,

    page === "dashboard"
      ? React.createElement(Dashboard, {
          onLogout: handleLogout,
        })
      : null
  );
}
