import { useEffect, useState } from "react";
import { supabase } from "./Supabase";

function ProgrammeResults({ setPage }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    const { data: students } = await supabase
      .from("students")
      .select("*");

    const { data: scores } = await supabase
      .from("scores")
      .select("*");

    const { data: programmes } = await supabase
      .from("programmes")
      .select("*");

    if (!students || !scores || !programmes) return;

    const programmeResults = programmes.map((programme) => {
      const list = students
        .map((student) => {
          const total = scores
            .filter(
              (score) =>
                score.student_id === student.id &&
                score.programme_id === programme.id
            )
            .reduce(
              (sum, score) => sum + Number(score.marks || 0),
              0
            );

          return {
            id: student.id,
            name: student.name,
            house: student.house,
            marks: total,
          };
        })
        .filter((student) => student.marks > 0)
        .sort((a, b) => b.marks - a.marks);

      return {
        programme: programme.programme,
        category: programme.category,
        venue: programme.venue,
        winners: list.slice(0, 3),
      };
    });

    setResults(programmeResults);
  };

  return (
    <div className="programmeResultsPage">

      {/* Back Button */}
      <button
        className="backButton"
        onClick={() => setPage("dashboard")}
      >
        ← Dashboard
      </button>

      <h1 className="resultsTitle">
        🏆 Programme Wise Results
      </h1>

      {/* Programme Grid */}
      <div className="programmeGrid">

        {results.map((item, index) => (
          <div className="programmeCard" key={index}>

            {/* Programme Header */}
            <div className="programmeHeader">

              <h2>
                #{String(index + 1).padStart(2, "0")}{" "}
                {item.programme}
              </h2>

              <p>
                <strong>Category:</strong> {item.category}
              </p>

              {item.venue && (
                <p>
                  <strong>Venue:</strong> {item.venue}
                </p>
              )}

            </div>

            {/* Winners */}
            <div className="winnerList">

              {item.winners.map((student, i) => (

                <div className="winnerRow" key={student.id}>

                  {/* Rank */}
                  <div className="rank">

                    {i === 0 && "🥇"}
                    {i === 1 && "🥈"}
                    {i === 2 && "🥉"}

                    <span>
                      {i + 1}
                    </span>

                  </div>

                  {/* Student Details */}
                  <div className="studentDetails">

                    <strong>
                      #{student.id} {student.name}
                    </strong>

                    <div className="house">
                      🏠 {student.house}
                    </div>

                  </div>

                  {/* Grade */}
                  <div className="grade">
                    A
                  </div>

                </div>

              ))}

            </div>

            {/* Congratulations - ONLY AT THE END */}
            <div className="congratulations">
              CONGRATULATIONS
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ProgrammeResults;