import { useState } from "react";

export default function GameForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      title,
      genre,
      rating: Number(rating),
    });

    setTitle("");
    setGenre("");
    setRating("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <label style={styles.label}>Game Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={styles.input}
      />

      <label style={styles.label}>Genre</label>
      <input
        type="text"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        required
        style={styles.input}
      />

      <label style={styles.label}>Rating (1 to 5)</label>
      <input
        type="number"
        min="1"
        max="5"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        required
        style={styles.input}
      />

      <button type="submit" style={styles.button}>
        Save Game
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "450px",
    margin: "30px auto",
    background: "linear-gradient(180deg, rgba(35, 0, 60, 0.96), rgba(15, 0, 30, 0.96))",
    padding: "28px",
    borderRadius: "22px",
    color: "white",
    border: "1px solid rgba(102, 247, 255, 0.35)",
    boxShadow: "0 0 18px rgba(102, 247, 255, 0.2)",
  },
  label: {
    color: "#ff8de1",
    fontWeight: "bold",
    marginTop: "5px",
  },
  input: {
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.15)",
    backgroundColor: "rgba(255,255,255,0.08)",
    color: "white",
    outline: "none",
  },
  button: {
    marginTop: "14px",
    padding: "14px",
    background: "linear-gradient(90deg, #ff4fd8, #66f7ff)",
    color: "#120018",
    border: "none",
    borderRadius: "999px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    boxShadow: "0 0 18px rgba(102, 247, 255, 0.35)",
  },
};