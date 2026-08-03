import { useEffect, useState } from "react";
import { supabase } from "./Supabase";

function OverallChampion({ setPage }) {
  const [houses, setHouses] = useState([]);

  useEffect(() => {
    loadChampion();
  }, []);

  const loadChampion = async () => {
    const { data: students } = await Supabase
      .from("students")
      .select("*");

    const { data: scores } = await Supabase
      .from("scores")
      .select("*");

    if (!students || !scores) return;

    const houseTotals = {};

    students.forEach((student) => {
      const total = scores
        .filter((s) => s.student_id === student.id)
        .reduce((sum, s) => sum + Number(s.marks), 0);

      const house = student.house;

      if (!houseTotals[house]) {
        houseTotals[house] = 0;
      }

      houseTotals[house] += total;
    });

    const result = Object.keys(houseTotals).map((house) => ({
      house,
      total: houseTotals[house],
    }));

    result.sort((a, b) => b.total - a.total);

    setHouses(result);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setPage("dashboard")}>
        ← Dashboard
      </button>

      <h1>🏆 Overall House Champion</h1>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr>
            <th>Rank</th>
            <th>House</th>
            <th>Total Marks</th>
          </tr>
        </thead>

        <tbody>
          {houses.map((house, index) => (
            <tr key={house.house}>
              <td>
                {index === 0
                  ? "🥇"
                  : index === 1
                  ? "🥈"
                  : index === 2
                  ? "🥉"
                  : index + 1}
              </td>

              <td>{house.house}</td>

              <td>{house.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OverallChampion;