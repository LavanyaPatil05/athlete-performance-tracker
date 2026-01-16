import { useEffect, useState } from "react";
import api from "../utils/api";

export default function Athletes() {
  const [athletes, setAthletes] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [sport, setSport] = useState("");

  useEffect(() => {
    fetchAthletes();
  }, []);

  const fetchAthletes = async () => {
    const res = await api.get("/athletes");
    setAthletes(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/athletes", {
      name,
      age,
      sport
    });

    setName("");
    setAge("");
    setSport("");

    fetchAthletes();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Athletes</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <input
          placeholder="Sport"
          value={sport}
          onChange={(e) => setSport(e.target.value)}
          required
        />
        <button type="submit">Add Athlete</button>
      </form>

      {athletes.length === 0 && <p>No athletes found</p>}

      <ul>
        {athletes.map((athlete) => (
          <li key={athlete._id}>
            {athlete.name} — {athlete.sport} ({athlete.age})
          </li>
        ))}
      </ul>
    </div>
  );
}
