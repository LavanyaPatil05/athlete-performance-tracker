import { useEffect, useState } from "react";
import api from "../utils/api";

export default function Scores() {
  const [athletes, setAthletes] = useState([]);
  const [athleteId, setAthleteId] = useState("");
  const [testName, setTestName] = useState("");
  const [value, setValue] = useState("");

  useEffect(() => {
    fetchAthletes();
  }, []);

  const fetchAthletes = async () => {
    const res = await api.get("/athletes");
    setAthletes(res.data);
  };

  const calculatePoints = () => {
    // simple normalization
    return testName.toLowerCase().includes("sprint")
      ? Math.round(1000 / value)
      : value * 10;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const points = calculatePoints();

    await api.post("/scores", {
      athleteId,
      testName,
      value,
      points
    });

    setTestName("");
    setValue("");
    alert("Score added!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Test Score</h1>

      <form onSubmit={handleSubmit}>
        <select
          value={athleteId}
          onChange={(e) => setAthleteId(e.target.value)}
          required
        >
          <option value="">Select Athlete</option>
          {athletes.map((a) => (
            <option key={a._id} value={a._id}>
              {a.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Test Name (e.g. 30m Sprint)"
          value={testName}
          onChange={(e) => setTestName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
        />

        <button type="submit">Add Score</button>
      </form>
    </div>
  );
}
