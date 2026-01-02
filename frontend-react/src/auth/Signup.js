import { useState } from "react";

export default function Signup({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const signup = async () => {
    const res = await fetch("http://localhost:5000/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      setMsg("Account created. Login now.");
    } else {
      setMsg(data.message || "Signup failed");
    }
  };

  return (
    <div className="card">
      <h3>Signup</h3>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={signup}>Create Account</button>

      <p>{msg}</p>

      <button onClick={onSwitch}>Already have an account?</button>
    </div>
  );
}
