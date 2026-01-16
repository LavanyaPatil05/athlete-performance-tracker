import { useEffect, useState } from "react";
import api from "../utils/api";

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    const res = await api.get("/leaderboard");
    setLeaders(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Leaderboard</h1>

      {leaders.length === 0 && <p>No scores yet</p>}

      <ol>
        {leaders.map((l, index) => (
          <li key={index}>
            {l.name} — {l.totalPoints} pts
          </li>
        ))}
      </ol>
    </div>
  );
}
