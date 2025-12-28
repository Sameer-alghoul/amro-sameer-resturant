import { useState } from "react";

export default function Contact() {
  const [msg, setMsg] = useState("");

  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    localStorage.setItem("last_message", JSON.stringify(data));
    setMsg("✅ Message saved locally! (Demo)");
    e.currentTarget.reset();
  }

  return (
    <div className="page">
      <h1>Contact</h1>
      <p className="mutedText">We reply as soon as possible.</p>

      <div className="contactGrid">
        <div className="infoCard">
          <h3>Visit us</h3>
          <p>Ramallah • Main Street</p>
          <p className="smallMuted">Phone: +970 59 000 0000</p>
          <p className="smallMuted">Email: hello@restaurant.com</p>

          <div className="hours">
            <div className="smallMuted">Hours</div>
            <div className="bold">Daily 10:00 – 23:00</div>
          </div>
        </div>

        <form className="formCard" onSubmit={submit}>
          <div>
            <label>Email</label>
            <input name="email" type="email" required placeholder="name@email.com" />
          </div>

          <div style={{ marginTop: 12 }}>
            <label>Message</label>
            <textarea name="message" rows="5" required placeholder="Write your message..." />
          </div>

          <button className="btn" type="submit" style={{ marginTop: 12 }}>
            Send
          </button>

          {msg && <p className="okMsg">{msg}</p>}
        </form>
      </div>
    </div>
  );
}