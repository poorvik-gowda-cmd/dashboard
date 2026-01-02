import { useState } from "react";

export default function Help() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendHelp = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("http://localhost:5000/help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("Message sent successfully");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("Failed to send message");
      }
    } catch (err) {
      setStatus("Server error");
    }
  };

  return (
    <div className="card">
      <h3>Help / Contact</h3>

      <form onSubmit={sendHelp}>
        <input
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Send</button>
      </form>

      {status && <p>{status}</p>}

      <a
        href="https://instagram.com/itz_poorvik.gowda_"
        target="_blank"
        rel="noreferrer"
      >
        Visit my Instagram
      </a>
    </div>
  );
}
