import { useEffect, useState } from "react";
import { supabase } from "./Supabase";

function ScoreEntry({ setPage }) {
  const [students, setStudents] = useState([]);
  const [judges, setJudges] = useState([]);
  const [programmes, setProgrammes] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [judgeId, setJudgeId] = useState("");
  const [programmeId, setProgrammeId] = useState("");
  const [score, setScore] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const { data: studentData } = await supabase
      .from("students")
      .select("*");

    const { data: judgeData } = await supabase
      .from("judges")
      .select("*");

    const { data: programmeData } = await supabase
      .from("programmes")
      .select("*");

    setStudents(studentData || []);
    setJudges(judgeData || []);
    setProgrammes(programmeData || []);
  };

  const handleSave = async () => {
    const { error } = await supabase
      .from("scores")
      .insert([
        {
          student_id: studentId,
          judge_id: judgeId,
          programme_id: programmeId,
          marks: score,
        },
      ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Score Saved");

    setStudentId("");
    setJudgeId("");
    setProgrammeId("");
    setScore("");
  };

  return (
    <div style={{ padding: "30px" }}>
      <button onClick={() => setPage("dashboard")}>
        ← Dashboard
      </button>

      <h1>Score Entry</h1>

      <select
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
      >
        <option value="">Select Student</option>
        {students.map((student) => (
          <option key={student.id} value={student.id}>
            {student.name}
          </option>
        ))}
      </select>

      <br />
      <br />

      <select
        value={judgeId}
        onChange={(e) => setJudgeId(e.target.value)}
      >
        <option value="">Select Judge</option>
        {judges.map((judge) => (
          <option key={judge.id} value={judge.id}>
            {judge.name}
          </option>
        ))}
      </select>

      <br />
      <br />

      <select
        value={programmeId}
        onChange={(e) => setProgrammeId(e.target.value)}
      >
        <option value="">Select Programme</option>
        {programmes.map((programme) => (
          <option key={programme.id} value={programme.id}>
            {programme.programme}
          </option>
        ))}
      </select>

      <br />
      <br />

      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleSave}>
        Save Score
      </button>
    </div>
  );
}

export default ScoreEntry;