import { useEffect, useState } from "react";
import Navbar from "../assets/components/Navbar";
import GameCard from "../assets/components/GameCard";
import { getGames, deleteGame } from "../assets/gamesService";

export default function HomePage() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    loadGames();
  }, []);

  async function loadGames() {
    try {
      const data = await getGames();
      setGames(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteGame(id);
      loadGames();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <h1 style={styles.heading}> My Games </h1>
        <p style={styles.subheading}>Your cute little game collection</p>

        {games.length === 0 ? (
          <p style={styles.empty}>No games added yet.</p>
        ) : (
          games.map((game) => (
            <GameCard key={game.id} game={game} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    color: "white",
  },
  container: {
    maxWidth: "850px",
    margin: "0 auto",
    padding: "30px 20px",
  },
  heading: {
    color: "#66f7ff",
    marginBottom: "8px",
    textAlign: "center",
    fontSize: "38px",
    textShadow: "0 0 12px rgba(102, 247, 255, 0.5)",
  },
  subheading: {
    textAlign: "center",
    color: "#ff9be8",
    marginBottom: "30px",
    fontSize: "18px",
  },
  empty: {
    textAlign: "center",
    color: "#ddd",
    background: "rgba(255,255,255,0.05)",
    padding: "20px",
    borderRadius: "16px",
  },
};