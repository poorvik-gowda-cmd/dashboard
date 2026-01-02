export default function Settings({ dark, setDark }) {
  return (
    <div className="card">
      <h3>Settings</h3>
      <button onClick={() => setDark(!dark)}>
        Switch to {dark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}
