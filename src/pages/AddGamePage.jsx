import { useNavigate } from "react-router-dom";
import Navbar from "../assets/components/Navbar";
import GameForm from "../assets/components/GameForm";
import { addGame } from "../assets/gamesService";

export default function AddGamePage() {
  const navigate = useNavigate();

  async function handleAddGame(gameData) {
    try {
      await addGame(gameData);
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <h1 style={styles.heading}> Add a New Game </h1>
        <p style={styles.subheading}>Build your dream gamer girl library</p>
        <GameForm onSubmit={handleAddGame} />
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
    textAlign: "center",
    fontSize: "36px",
    marginBottom: "8px",
    textShadow: "0 0 12px rgba(102, 247, 255, 0.5)",
  },
  subheading: {
    textAlign: "center",
    color: "#ff9be8",
    marginBottom: "20px",
    fontSize: "18px",
  },
};