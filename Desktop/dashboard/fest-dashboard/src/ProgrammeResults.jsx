import { useEffect, useState } from "react";
import { supabase } from "./Supabase";

function ProgrammeResults({ setPage }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    const { data: students } = await Supabase
      .from("students")
      .select("*");

    const { data: scores } = await Supabase
      .from("scores")
      .select("*");

    const { data: programmes } = await Supabase
      .from("programmes")
      .select("*");

    if (!students ||  !scores ||  !programmes) return;

    const programmeResults = programmes.map((programme) => {
      const list = students.map((student) => {
        const total = scores
          .filter(
            (score) =>
              score.student_id === student.id &&
              score.programme_id === programme.id
          )
          .reduce((sum, score) => sum + Number(score.marks), 0);

        return {
          id: student.id,
          name: student.name,
          house: student.house,
          marks: total,
        };
      });

      list.sort((a, b) => b.marks - a.marks);

      return {
        programme: programme.programme,
        category: programme.category,
        venue: programme.venue,
        winners: list.filter((item) => item.marks > 0),
      };
    });

    setResults(programmeResults);
    console.log(programmeResults);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setPage("dashboard")}>
        ← Dashboard
      </button>

      <h1>🏆 Programme Wise Results</h1>

      {results.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "25px",
            background: "#fff",
          }}
        >
          <h2
            style={{
              background: "#2563eb",
              color: "white",
              padding: "10px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            {item.programme}
          </h2>

          <p>
            <strong>Category:</strong> {item.category}
          </p>

          <p>
            <strong>Venue:</strong> {item.venue}
          </p>

          <table
            border="1"
            cellPadding="10"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "10px",
            }}
          >
            <thead>
              <tr>
                <th>Rank</th>
                <th>Student</th>
                <th>House</th>
                <th>Marks</th>
              </tr>
            </thead>

            <tbody>
              {item.winners.slice(0, 3).map((student, i) => (
                <tr key={student.id}>
                  <td>
                    {i === 0
                      ? "🥇"
                      : i === 1
                      ? "🥈"
                      : i === 2
                      ? "🥉"
                      : i + 1}
                  </td>

                  <td>{student.name}</td>

                  <td>{student.house}</td>

                  <td>{student.marks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default ProgrammeResults;