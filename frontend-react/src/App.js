import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./Dashboard";
import Settings from "./Settings";
import Help from "./Help";

import Login from "./auth/Login";
import Signup from "./auth/Signup";
import { getToken, logout } from "./auth/auth";

export default function App() {
  // AUTH STATE
  const [loggedIn, setLoggedIn] = useState(!!getToken());
  const [authMode, setAuthMode] = useState("login");

  // UI STATE
  const [active, setActive] = useState("dashboard");
  const [dark, setDark] = useState(true);

  // -------- AUTH SCREENS --------
  if (!loggedIn) {
    return authMode === "login" ? (
      <Login
        onLogin={() => setLoggedIn(true)}
        onSwitch={() => setAuthMode("signup")}
      />
    ) : (
      <Signup onSwitch={() => setAuthMode("login")} />
    );
  }

  // -------- MAIN APP --------
  return (
    <div className={dark ? "dark" : "light"}>
      <div className="app-layout">
        <Sidebar active={active} setActive={setActive} />

        <main className="main-content">
          {/* Top logout button */}
          <button
            onClick={() => {
              logout();
              setLoggedIn(false);
            }}
            style={{ marginBottom: "12px" }}
          >
            Logout
          </button>

          {active === "dashboard" && <Dashboard />}
          {active === "help" && <Help />}
          {active === "settings" && (
            <Settings dark={dark} setDark={setDark} />
          )}
        </main>
      </div>
    </div>
  );
}






