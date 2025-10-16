import { Link } from "react-router-dom";
import hero from "@/assets/hero.jpg";

export default function Landing() {
  return (
    <div style={{ ...styles.wrap, backgroundImage: `url(${hero})` }}>
      <div style={styles.card}>
        <h1 style={{ margin: 0 }}>Verdant Houseplants Co.</h1> {/* Company name */}
        <p style={{ opacity: 0.9 }}>
          We curate resilient, low-maintenance indoor plants that clean your air
          and calm your space—delivered to your door.
        </p> {/* Paragraph */}
        <Link to="/products" style={styles.cta}>Get Started</Link> {/* Button → listing */}
      </div>
    </div>
  );
}

const styles = {
  wrap: { minHeight: "100vh", backgroundSize: "cover", backgroundPosition: "center", display: "grid", placeItems: "center" },
  card: { background: "rgba(1, 1, 1, 0.92)", padding: 32, borderRadius: 16, width: 520, textAlign: "center", boxShadow: "0 10px 30px rgba(0,0,0,0.15)" },
  cta: { display: "inline-block", marginTop: 12, padding: "10px 16px", borderRadius: 10, background: "#0b5", color:  "rgba(1, 1, 1, 0.92)", textDecoration: "none", fontWeight: 600 },
};
