import { supabase } from "./Supabase";
import { useState, useEffect } from "react";

function Judges({ setPage }) {
  const [showForm, setShowForm] = useState(false);
  const [judges, setJudges] = useState([]);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [category, setCategory] = useState("");
  const [programme, setProgramme] = useState("");
  const [editId, setEditId] = useState(null);

  const loadJudges = async () => {
    const { data, error } = await supabase
      .from("judges")
      .select("*")
      .order("id");

    if (error) {
      alert(error.message);
      return;
    }

    setJudges(data);
  };

  useEffect(() => {
    loadJudges();
  }, []);

  const handleSave = async () => {
    if (editId !== null) {
      const { error } = await supabase
        .from("judges")
        .update({
          name,
          mobile,
          category,
          programme,
        })
        .eq("id", editId);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Judge Updated");
    } else {
      const { error } = await supabase
        .from("judges")
        .insert([
          {
            name,
            mobile,
            category,
            programme,
          },
        ]);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Judge Saved");
    }

    loadJudges();

    setName("");
    setMobile("");
    setCategory("");
    setProgramme("");
    setEditId(null);
    setShowForm(false);
  };
  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this Judge?");

    if (!ok) return;

    const { error } = await supabase
      .from("judges")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Judge Deleted");
    loadJudges();
  };

  return (
    <div style={{ padding: "30px" }}>
      <button onClick={() => setPage("dashboard")}>
        ← Dashboard
      </button>

      <h1>Judges</h1>

      <button
        onClick={() => {
          setShowForm(true);
          setEditId(null);
          setName("");
          setMobile("");
          setCategory("");
          setProgramme("");
        }}
      >
        Add Judge
      </button>

      {showForm && (
        <div style={{ marginTop: "20px" }}>
          <input
            type="text"
            placeholder="Judge Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br /><br />

          <input
            type="text"
            placeholder="Mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
          <br /><br />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <br /><br />

          <input
            type="text"
            placeholder="Programme"
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
          />
          <br /><br />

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
            <th>Mobile</th>
            <th>Category</th>
            <th>Programme</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {judges.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.mobile}</td>
              <td>{item.category}</td>
              <td>{item.programme}</td>

              <td>
                <button
                  onClick={() => {
                    setEditId(item.id);
                    setName(item.name);
                    setMobile(item.mobile);
                    setCategory(item.category);
                    setProgramme(item.programme);
                    setShowForm(true);
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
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

export default Judges;