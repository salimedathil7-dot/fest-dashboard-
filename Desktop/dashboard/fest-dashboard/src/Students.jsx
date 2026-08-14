import { useState, useEffect } from "react";
import { supabase } from "./Supabase";

function Students({ setPage }) {
  const [showForm, setShowForm] = useState(false);

  const [students, setStudents] = useState([]);

  // Student details
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [house, setHouse] = useState("");

  const [editId, setEditId] = useState(null);

  // Load students
  const loadStudents = async () => {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("id");

    if (error) {
      alert(error.message);
      return;
    }

    setStudents(data || []);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // Save / Update student
  const handleSave = async () => {
    if (!code || !name || !studentClass || !house) {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {
      // UPDATE
      const { error } = await supabase
        .from("students")
        .update({
          code,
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
      // INSERT
      const { error } = await supabase
        .from("students")
        .insert([
          {
            code,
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

    // Reload students
    loadStudents();

    // Clear form
    setCode("");
    setName("");
    setStudentClass("");
    setHouse("");
    setEditId(null);
    setShowForm(false);
  };

  // Delete student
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
      {/* Dashboard Button */}
      <button onClick={() => setPage("dashboard")}>
        ← Dashboard
      </button>

      <h1>Students</h1>

      {/* Add Student Button */}
      <button
        onClick={() => {
          setShowForm(true);
          setEditId(null);

          setCode("");
          setName("");
          setStudentClass("");
          setHouse("");
        }}
      >
        Add Student
      </button>

      {/* Student Form */}
      {showForm && (
        <div style={{ marginTop: "20px" }}>

          {/* Student Code */}
          <input
            type="text"
            placeholder="Student Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />

          <br />
          <br />

          {/* Student Name */}
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <br />
          <br />

          {/* Class */}
          <input
            type="text"
            placeholder="Class"
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
          />

          <br />
          <br />

          {/* House */}
          <input
            type="text"
            placeholder="House"
            value={house}
            onChange={(e) => setHouse(e.target.value)}
          />

          <br />
          <br />

          {/* Save / Update */}
          <button onClick={handleSave}>
            {editId !== null ? "Update" : "Save"}
          </button>
        </div>
      )}
      {/* Students Table */}
      <table
        border="1"
        cellPadding="10"
        style={{
          marginTop: "20px",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Code</th>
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

              {/* Student Code */}
              <td>{student.code}</td>

              <td>{student.name}</td>

              <td>{student.class}</td>

              <td>{student.house}</td>

              {/* Actions */}
              <td>
                {/* Edit */}
                <button
                  onClick={() => {
                    setEditId(student.id);

                    setCode(student.code || "");
                    setName(student.name || "");
                    setStudentClass(student.class || "");
                    setHouse(student.house || "");

                    setShowForm(true);
                  }}
                >
                  Edit
                </button>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(student.id)}
                  style={{
                    marginLeft: "10px",
                    color: "red",
                  }}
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