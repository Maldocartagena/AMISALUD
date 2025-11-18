// src/App.jsx
import { useState } from "react";
import Landing from "./Pages/Landing";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";

export default function App() {
  const [page, setPage] = useState("landing");

  const handleLogout = () => {
    setPage("landing");
  };

  return (
    <>
      {page === "landing" && (
        <Landing goToLogin={() => setPage("login")} />
      )}

      {page === "login" && (
        <Login onNavigate={setPage} />
      )}

      {page === "dashboard" && (
        <Dashboard onLogout={handleLogout} />
      )}
    </>
  );
}
