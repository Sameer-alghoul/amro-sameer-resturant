import { useState } from "react";

export default function Reservation() {
  const [msg, setMsg] = useState("");

  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());

    localStorage.setItem("last_reservation", JSON.stringify(data));
    setMsg("✅ Reservation saved locally!");

    e.currentTarget.reset();
  }

  return (
    <div className="page">
      <h1>Reservation</h1>
      <p className="mutedText">Book a table in less than a minute.</p>

      <form className="formCard" onSubmit={submit}>
        <div className="grid2">
          <div>
            <label>Name</label>
            <input name="name" required placeholder="Your name" />
          </div>

          <div>
            <label>Phone</label>
            <input name="phone" required placeholder="05x xxx xxxx" />
          </div>
        </div>

        <div className="grid2">
          <div>
            <label>Date</label>
            <input type="date" name="date" required />
          </div>

          <div>
            <label>Time</label>
            <input type="time" name="time" required />
          </div>
        </div>

        <div className="grid2">
          <div>
            <label>Guests</label>
            <input type="number" name="guests" min="1" max="20" defaultValue="2" required />
          </div>

          <div>
            <label>Note</label>
            <input name="note" placeholder="Any preference?" />
          </div>
        </div>

        <button className="btn" type="submit">Confirm</button>
        {msg && <p className="okMsg">{msg}</p>}
      </form>
    </div>
  );
}