import { useState, useEffect } from "react";
import { supabase } from "./Supabase";

function Students({ setPage }) {
  const [showForm, setShowForm] = useState(false);

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [house, setHouse] = useState("");
  const [editId, setEditId] = useState(null);

  const loadStudents = async () => {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("id");

    if (!error) {
      setStudents(data);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);
  const handleSave = async () => {
    if (editId !== null) {
      const { error } = await supabase
        .from("students")
        .update({
          name,
          class: studentClass,
          house,
        })
        .eq("id", editId);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Student Updated");
    } else {
      const { error } = await supabase
        .from("students")
        .insert([
          {
            name,
            class: studentClass,
            house,
          },
        ]);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Student Saved");
    }

    loadStudents();

    setName("");
    setStudentClass("");
    setHouse("");
    setEditId(null);
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this student?");

    if (!ok) return;

    const { error } = await supabase
      .from("students")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    loadStudents();
  };
  return (
  <div style={{ padding: "30px" }}>
    <button onClick={() => setPage("dashboard")}>
      ← Dashboard
    </button>

    <h1>Students</h1>

    <button
      onClick={() => {
        setShowForm(true);
        setEditId(null);
        setName("");
        setStudentClass("");
        setHouse("");
      }}
    >
      Add Student
    </button>

    {showForm && (
      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="Class"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="House"
          value={house}
          onChange={(e) => setHouse(e.target.value)}
        />
        <br />
        <br />

        <button onClick={handleSave}>
          {editId !== null ? "Update" : "Save"}
        </button>
      </div>
    )}
    <table
      border="1"
      cellPadding="10"
      style={{ marginTop: "20px", width: "100%" }}
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Class</th>
          <th>House</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.id}</td>
            <td>{student.name}</td>
            <td>{student.class}</td>
            <td>{student.house}</td>

            <td>
              <button
                onClick={() => {
                  setEditId(student.id);
                  setName(student.name);
                  setStudentClass(student.class);
                  setHouse(student.house);
                  setShowForm(true);
                }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(student.id)}
                style={{ marginLeft: "10px", color: "red" }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
}

export default Students;