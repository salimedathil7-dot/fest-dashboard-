import { useState, useEffect } from "react";
import { supabase } from "./Supabase";

function Programmes({ setPage }) {
  const [showForm, setShowForm] = useState(false);

  const [programmes, setProgrammes] = useState([]);

  const [code, setCode] = useState("");
  const [programme, setProgramme] = useState("");
  const [category, setCategory] = useState("");
  const [venue, setVenue] = useState("");
  const [editId, setEditId] = useState(null);

  const loadProgrammes = async () => {
    const { data, error } = await supabase
      .from("programmes")
      .select("*")
      .order("id");

    if (!error) {
      setProgrammes(data);
    } else {
      alert(error.message);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    const newStatus =
      currentStatus === "Published" ? "Pending" : "Published";

    const { error } = await supabase
      .from("programmes")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    loadProgrammes();
  };

  useEffect(() => {
    loadProgrammes();
  }, []);

  const handleSave = async () => {
    if (!code || !programme || !category || !venue) {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {
      const { error } = await supabase
        .from("programmes")
        .update({
          code,
          programme,
          category,
          venue,
        })
        .eq("id", editId);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Programme Updated");
    } else {
      const { error } = await supabase
        .from("programmes")
        .insert([
          {
            code,
            programme,
            category,
            venue,
            status: "Pending",
          },
        ]);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Programme Saved");
    }

    loadProgrammes();

    setCode("");
    setProgramme("");
    setCategory("");
    setVenue("");
    setEditId(null);
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this Programme?");

    if (!ok) return;

    const { error } = await supabase
      .from("programmes")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    loadProgrammes();
  };

  return (
    <div style={{ padding: "30px" }}>
      <button onClick={() => setPage("dashboard")}>
        ← Dashboard
      </button>

      <h1>Programmes</h1>

      <button
        onClick={() => {
          setShowForm(true);
          setEditId(null);
          setCode("");
          setProgramme("");
          setCategory("");
          setVenue("");
        }}
      >
        Add Programme
      </button>

      {showForm && (
        <div style={{ marginTop: "20px" }}>

          {/* Programme Code */}
          <input
            type="text"
            placeholder="Programme Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <br />
          <br />

          {/* Programme Name */}
          <input
            type="text"
            placeholder="Programme"
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
          />
          <br />
          <br />

          {/* Category */}
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <br />
          <br />

          {/* Venue */}
          <input
            type="text"
            placeholder="Venue"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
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
        style={{
          marginTop: "20px",
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Code</th>
            <th>Programme</th>
            <th>Category</th>
            <th>Venue</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {programmes.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>

              <td>{item.code}</td>

              <td>{item.programme}</td>

              <td>{item.category}</td>

              <td>{item.venue}</td>

              <td>{item.status}</td>

              <td>
                {/* Edit */}
                <button
                  onClick={() => {
                    setEditId(item.id);
                    setCode(item.code || "");
                    setProgramme(item.programme || "");
                    setCategory(item.category || "");
                    setVenue(item.venue || "");
                    setShowForm(true);
                  }}
                >
                  Edit
                </button>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(item.id)}
                  style={{
                    marginLeft: "10px",
                    color: "red",
                  }}
                >
                  Delete
                </button>

                {/* Publish / Pending */}
                <button
                  onClick={() =>
                    toggleStatus(item.id, item.status)
                  }
                  style={{
                    marginLeft: "10px",
                    color: "green",
                  }}
                >
                  {item.status === "Published"
                    ? "Make Pending"
                    : "Publish"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Programmes;