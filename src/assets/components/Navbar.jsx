import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🎮 GameTracker</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>My Games</Link>
        <Link to="/add" style={styles.link}>Add Game</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 30px",
    background: "rgba(20, 0, 35, 0.95)",
    borderBottom: "2px solid #ff4fd8",
    boxShadow: "0 0 20px rgba(255, 79, 216, 0.35)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    color: "#ff66d9",
    margin: 0,
    fontSize: "28px",
    textShadow: "0 0 10px #ff66d9, 0 0 20px #ff66d9",
  },
  links: {
    display: "flex",
    gap: "18px",
  },
  link: {
    color: "#66f7ff",
    fontWeight: "bold",
    fontSize: "16px",
    padding: "10px 16px",
    borderRadius: "999px",
    background: "rgba(102, 247, 255, 0.08)",
    border: "1px solid rgba(102, 247, 255, 0.4)",
    boxShadow: "0 0 10px rgba(102, 247, 255, 0.2)",
  },
};