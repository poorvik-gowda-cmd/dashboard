export default function Sidebar({ active, setActive }) {
  return (
    <aside className="sidebar">
      <button
        className={active === "dashboard" ? "active" : ""}
        onClick={() => setActive("dashboard")}
      >
        Dashboard
      </button>

      <button
        className={active === "help" ? "active" : ""}
        onClick={() => setActive("help")}
      >
        Help
      </button>

      <button
        className={active === "settings" ? "active" : ""}
        onClick={() => setActive("settings")}
      >
        Settings
      </button>
    </aside>
  );
}


