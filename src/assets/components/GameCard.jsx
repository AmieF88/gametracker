export default function GameCard({ game, onDelete }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{game.title}</h3>
      <p style={styles.text}><strong>Genre:</strong> {game.genre}</p>
      <p style={styles.text}><strong>Rating:</strong> {game.rating}/5</p>

      <button style={styles.button} onClick={() => onDelete(game.id)}>
        Delete
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "linear-gradient(180deg, rgba(35, 0, 60, 0.95), rgba(18, 0, 35, 0.95))",
    color: "white",
    padding: "22px",
    borderRadius: "20px",
    marginBottom: "18px",
    border: "1px solid rgba(255, 102, 217, 0.4)",
    boxShadow: "0 0 18px rgba(255, 102, 217, 0.25)",
  },
  title: {
    color: "#ff8de1",
    marginBottom: "12px",
    fontSize: "24px",
    textShadow: "0 0 10px rgba(255, 141, 225, 0.5)",
  },
  text: {
    color: "#d9d9ff",
    fontSize: "16px",
    marginBottom: "10px",
  },
  button: {
    marginTop: "12px",
    padding: "12px 18px",
    background: "linear-gradient(90deg, #ff4fd8, #a84dff)",
    color: "white",
    border: "none",
    borderRadius: "999px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 0 15px rgba(255, 79, 216, 0.45)",
  },
};