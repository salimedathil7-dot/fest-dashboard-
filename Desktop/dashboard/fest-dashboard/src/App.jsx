import Login from "./Login";
import HousePoints from "./HousePoints";
import OverallChampion from "./OverallChampion";
import ProgrammeResults from "./ProgrammeResults";
import { useState } from "react";
import Dashboard from "./Dashboard";
import Students from "./Students";
import Judges from "./Judges";
import Programmes from "./Programmes";
import ScoreEntry from "./ScoreEntry";
import Results from "./Results";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [loggedIn, setLoggedIn] = useState(false);
if (!loggedIn) {
  return <Login onLogin={() => setLoggedIn(true)} />;
}
  return (
    <>
      {page === "dashboard" && (
        <Dashboard setPage={setPage} />
      )}

      {page === "students" && (
        <Students setPage={setPage} />
      )}

      {page === "judges" && (
        <Judges setPage={setPage} />
      )}

      {page === "programmes" && (
        <Programmes setPage={setPage} />
      )}

      {page === "scoreEntry" && (
        <ScoreEntry setPage={setPage} />
      )}

      {page === "results" && (
        <Results setPage={setPage} />
      )}
      {page === "programmeResults" && (
        <ProgrammeResults setPage={setPage} />
      )}
      {page === "overallChampion" && (
  <OverallChampion setPage={setPage} />
)}
{page === "housePoints" && (
  <HousePoints setPage={setPage} />
)}
    </>
  );
}

export default App;