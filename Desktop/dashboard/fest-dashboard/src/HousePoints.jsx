import { useEffect, useState } from "react";
import { getHousePoints } from "./HouseUtils";

function HousePoints({ setPage }) {
  const [houses, setHouses] = useState([]);

  useEffect(() => {
    loadPoints();
  }, []);

  const loadPoints = async () => {
    const data = await getHousePoints();
    setHouses(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setPage("dashboard")}>
        ← Back to Dashboard
      </button>

      <h1>🏆 House Points</h1>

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
            <th>Points</th>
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

              <td>{house.house.toUpperCase()}</td>
              <td>{house.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HousePoints;