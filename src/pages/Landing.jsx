import { Link } from "react-router-dom";
import hero from "@/assets/hero.jpg";

export default function Landing() {
  return (
    <div style={{ ...styles.wrap, backgroundImage: `url(${hero})` }}>
      <div style={styles.overlay}>
        <div style={styles.card}>
          <h1 style={{ margin: 0 }}>Verdant Houseplants Co.</h1>
          <p style={{ opacity: 0.9 }}>
            We curate resilient, low-maintenance indoor plants that clean your air
            and calm your space—delivered to your door.
          </p>
          <Link to="/products" style={styles.cta}>
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    height: "100vh", // full viewport height
    width: "100vw", // full viewport width
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },
  overlay: {
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.6)", // slight overlay for text readability
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "rgba(255, 255, 255, 0.1)",
    padding: 32,
    borderRadius: 16,
    textAlign: "center",
    color: "#fff",
    maxWidth: 600,
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  },
  cta: {
    display: "inline-block",
    marginTop: 12,
    padding: "10px 20px",
    borderRadius: 10,
    background: "#0b5",
    color: "#000",
    textDecoration: "none",
    fontWeight: 600,
  },
};
