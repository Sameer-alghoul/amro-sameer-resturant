import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="heroOverlay">
          <p className="tag">🔥 Modern Restaurant</p>
          <h1>
            Fine Taste, <span className="gold">Fresh</span> Moments
          </h1>
          <p className="sub">
            Welcome to our restaurant. Explore the menu and book your table in seconds.
          </p>

          <div className="heroBtns">
            <Link className="btn" to="/menu">Explore Menu</Link>
            <Link className="btn btnGhost" to="/reservation">Book a Table</Link>
          </div>
        </div>
      </section>

      <div className="page">
        <h2 className="sectionTitle">Popular Categories</h2>

        <div className="catGrid">
          <div className="catCard">
            <h3>Burgers</h3>
            <p>Juicy & handcrafted</p>
          </div>
          <div className="catCard">
            <h3>Pizza</h3>
            <p>Stone-baked goodness</p>
          </div>
          <div className="catCard">
            <h3>Salads</h3>
            <p>Fresh & healthy</p>
          </div>
        </div>
      </div>
    </>
  );
}