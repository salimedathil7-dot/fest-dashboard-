import { useEffect, useState } from "react";
import { supabase } from "./Supabase";

function Results({ setPage }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    const { data: students, error: studentError } = await supabase
      .from("students")
      .select("*");

    console.log("Students:", students);
    console.log("Student Error:", studentError);

    const { data: scores, error: scoreError } = await supabase
      .from("scores")
      .select("*");

    console.log("Scores:", scores);
    console.log("Score Error:", scoreError);

    if (studentError || scoreError) {
      alert("Error loading data");
      return;
    }

    const finalResults = students.map((student) => {
      const studentScores = scores.filter(
        (score) => score.student_id === student.id
      );

      const total = studentScores.reduce(
        (sum, item) => sum + Number(item.marks),
        0
      );

      return {
        ...student,
        total,
      };
    });

    finalResults.sort((a, b) => b.total - a.total);

    setResults(finalResults);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setPage("dashboard")}>
        ← Dashboard
      </button>

      <h1>🏆 Leaderboard</h1>

      {results.length === 0 ? (
        <p>No Results Found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Student</th>
              <th>Total Marks</th>
            </tr>
          </thead>

          <tbody>
            {results.map((student, index) => (
              <tr key={student.id}>
                <td>
                  {index === 0
                    ? "🥇"
                    : index === 1
                    ? "🥈"
                    : index === 2
                    ? "🥉"
                    : index + 1}
                </td>

                <td>{student.name}</td>

                <td>{student.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Results;