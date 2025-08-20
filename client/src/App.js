import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [players, setPlayers] = useState([]);
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/players").then(res => setPlayers(res.data));
  }, []);

  const addPlayer = async () => {
    await axios.post("http://localhost:5000/players", { name, score: Number(score) });
    const res = await axios.get("http://localhost:5000/players");
    setPlayers(res.data);
    setName(""); setScore("");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Leaderboard</h1>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Score" value={score} onChange={e => setScore(e.target.value)} />
      <button onClick={addPlayer}>Add</button>

      <ul>
        {players.map((p, i) => (
          <li key={i}>{p.name} - {p.score}</li>
        ))}
      </ul>
    </div>
  );
}
