import { useEffect, useState } from "react";
import { supabase } from "./Supabase";
import { getHousePoints } from "./HouseUtils";

import "./App.css";

import banner from "./assets/banner.jpg";
import trophy from "./assets/trophy.png";
import programicon from "./assets/programicon.png";

import { FaHouse } from "react-icons/fa6";

import {
  FaChartLine,
  FaMusic,
  FaMedal,
  FaTrophy,
} from "react-icons/fa6";

import {
  FaMicrophone,
  FaPenFancy,
  FaQuestionCircle,
} from "react-icons/fa";

import { GiDramaMasks } from "react-icons/gi";

import {
  MdDashboard,
  MdGroups,
  MdGavel,
  MdEditNote,
  MdLeaderboard,
  MdHome,
  MdMilitaryTech,
  MdCheckCircle,
  MdHourglassEmpty,
} from "react-icons/md";
function Dashboard({ setPage }) {

  const [students, setStudents] = useState(0);
  const [programmes, setProgrammes] = useState(0);
  const [Published, setPublished] = useState(0);
  const [Pending, setPending] = useState(0);

  const [results, setResults] = useState([]);

  const [menuOpen, setMenuOpen] = useState(false);

  const [housePoints, setHousePoints] = useState([
    {
      house: "green",
      points: 0,
    },
    {
      house: "red",
      points: 0,
    },
  ]);

  useEffect(() => {
    loadDashboard();
  }, []);
  const loadDashboard = async () => {

  const { count: studentCount } = await supabase
    .from("students")
    .select("*", { count: "exact", head: true });

  const { count: programmeCount } = await supabase
    .from("programmes")
    .select("*", { count: "exact", head: true });

  const { data: programmesData } = await supabase
    .from("programmes")
    .select("status");

  const publishedCount =
    programmesData?.filter(
      (p) => p.status === "Published"
    ).length || 0;

  const pendingCount =
    programmesData?.filter(
      (p) => p.status === "Pending"
    ).length || 0;

  setStudents(studentCount ?? 0);
  setProgrammes(programmeCount ?? 0);
  setPublished(publishedCount);
  setPending(pendingCount);

  const points = await getHousePoints();
  setHousePoints(points);

  const { data: studentsData } = await supabase
    .from("students")
    .select("*");

  const { data: scoresData } = await supabase
    .from("scores")
    .select("*");

  const { data: publishedProgrammes } = await supabase
    .from("programmes")
    .select("*")
    .eq("status", "Published");

  const programmeResults = publishedProgrammes.map((programme) => {

    const list = studentsData.map((student) => {

      const total = scoresData
        .filter(
          (score) =>
            score.student_id === student.id &&
            score.programme_id === programme.id
        )
        .reduce(
          (sum, score) => sum + Number(score.marks),
          0
        );

      return {
        id: student.id,
        code: student.code,
        name: student.name,
        house: student.house,
        marks: total,
      };

    });

    list.sort((a, b) => b.marks - a.marks);

    return {
      ...programme,
      winners: list
        .filter((item) => item.marks > 0)
        .slice(0, 3),
    };

  });

  setResults(programmeResults);

};
return (

  <div className="layout">

    <button
      className="menuBtn"
      onClick={() => setMenuOpen(!menuOpen)}
    >
      ☰
    </button>

    <div className={`sidebar ${menuOpen ? "show" : ""}`}>

      <div className="logoSection">

        <div className="logoIcon"></div>

        <div className="logoText">
          <h2>Sali.in</h2>
          <p>Track your fest easy</p>
        </div>

      </div>

      <ul className="menu">

        <li onClick={() => setPage("dashboard")}>
          <MdDashboard className="menuIcon dashboardIcon" />
          <span>Dashboard</span>
        </li>

        <li onClick={() => setPage("students")}>
          <MdGroups className="menuIcon studentIcon" />
          <span>All Students</span>
        </li>

        <li onClick={() => setPage("programmes")}>
          <FaTrophy className="menuIcon competitionIcon" />
          <span>Competitions</span>
        </li>

        <li onClick={() => setPage("judges")}>
          <MdGavel className="menuIcon judgeIcon" />
          <span>Judge Panel / Results</span>
        </li>

        <li onClick={() => setPage("scoreEntry")}>
          <MdEditNote className="menuIcon scoreIcon" />
          <span>Attendance & Codes</span>
        </li>

        <li onClick={() => setPage("results")}>
          <MdLeaderboard className="menuIcon resultIcon" />
          <span>Scoreboard</span>
        </li>

        <li onClick={() => setPage("housePoints")}>
          <MdHome className="menuIcon houseIcon" />
          <span>Bonus / Minus Points</span>
        </li>

        <li onClick={() => setPage("overallChampion")}>
          <MdMilitaryTech className="menuIcon championIcon" />
          <span>Overall Champion</span>
        </li>

      </ul>

    </div>

    <div className="content container-fluid py-3">

      <div className="dashboard">
<div className="bannerBox">
  <img src={banner} alt="Festival Banner" />
</div>

<div className="row g-4">

  <div className="col-6 col-lg-3">
    <div className="card h-100 text-center">
      <div className="cardIcon">
        <MdGroups />
      </div>
      <p>Students</p>
      <h2>{students}</h2>
    </div>
  </div>

  <div className="col-6 col-lg-3">
    <div className="card h-100 text-center">
      <div className="cardIcon">
        <MdMilitaryTech />
      </div>
      <p>Programmes</p>
      <h2>{programmes}</h2>
    </div>
  </div>

  <div className="col-6 col-lg-3">
    <div className="card h-100 text-center">
      <div className="cardIcon">
        <MdCheckCircle />
      </div>
      <p>Published</p>
      <h2>{Published}</h2>
    </div>
  </div>

  <div className="col-6 col-lg-3">
    <div className="card h-100 text-center">
      <div className="cardIcon">
        <MdHourglassEmpty />
      </div>
      <p>Pending</p>
      <h2>{Pending}</h2>
    </div>
  </div>

</div>
<div className="row g-4 mt-4">

  <div className="col-12 col-xl-8">

    <div className="houseLeft">

      <h2 className="sectionTitle">
        <FaTrophy className="titleIcon" />
        House Points
      </h2>

      <div className="row g-3">

        {housePoints.map((house) => (

          <div
            key={house.house}
            className="col-12 col-md-6"
          >

            <div
              className={
                house.house.toLowerCase() === "green"
                  ? "greenHouse"
                  : "redHouse"
              }
            >

              <h3>
                {house.house.toUpperCase()} HOUSE
              </h3>

              <h1>{house.points}</h1>

              <p>Points</p>

            </div>

          </div>

        ))}

      </div>

    </div>

  </div>

  <div className="col-12 col-xl-4">

    <div className="championCard">

      <h2>
        OVERALL CHAMPION
      </h2>

      <img
        src={trophy}
        alt="Champion Trophy"
        className="trophyImage"
      />

      <h1
        style={{
          color:
            housePoints.length > 0 &&
            housePoints.reduce((a, b) =>
              a.points > b.points ? a : b
            ).house.toLowerCase() === "red"
              ? "#dc2626"
              : "#16a34a",
        }}
      >
        {housePoints.length > 0
          ? housePoints.reduce((a, b) =>
              a.points > b.points ? a : b
            ).house
          : "Green"}{" "}
        House
      </h1>

      <p>
        {housePoints.length > 0
          ? housePoints.reduce((a, b) =>
              a.points > b.points ? a : b
            ).points
          : 0}{" "}
        Points
      </p>

    </div>

  </div>

</div>
<div className="liveResults">

  <div className="resultHeader">

    <h2>
      <FaChartLine className="titleIcon" />
      Live Programme Results
    </h2>

  </div>

  <div className="row g-4">

    {results.map((programme) => (

      <div
        key={programme.id}
        className="col-12 col-md-6 col-xl-4"
      >

        <div className="programmeCard">

          <h3 className="programmeTitle">

            <span className="programmeIcon">
              <img
                src={programicon}
                alt="Programme"
                className="programmeImage"
              />
            </span>

            <span>

              <span className="programmeCode">
                #{programme.code}
              </span>{" "}

              {programme.programme}

            </span>

          </h3>

          <p className="programmeCategory">

            Category : {programme.category}

          </p>

          <div className="resultCard">

            {programme.winners.map((student, index) => (

              <div
                key={student.id}
                className="winnerItem"
              >

                <div className="winnerLeft">

                  <div className="positionBadge">

                    <span className="medal">

                      {index === 0 ? (
                        <FaMedal className="goldMedal" />
                      ) : index === 1 ? (
                        <FaMedal className="silverMedal" />
                      ) : (
                        <FaMedal className="bronzeMedal" />
                      )}

                    </span>

                    <span className="positionText">

                      {index === 0
                        ? "1st"
                        : index === 1
                        ? "2nd"
                        : "3rd"}

                    </span>

                  </div>

                  <div className="winnerInfo">
                    <div className="winnerInfo">

  <span className="winnerName">

    <span className="studentCode">
      #{student.code}
    </span>{" "}

    {student.name}

  </span>

  <small className="winnerHouse">

    <FaHouse
      className={
        student.house.toLowerCase() === "red"
          ? "houseIcon redHouseIcon"
          : "houseIcon greenHouseIcon"
      }
    />

    {student.house.toUpperCase()} HOUSE

  </small>

</div>

</div>

<span className="winnerGrade">

  {student.marks >= 80
    ? "A"
    : student.marks >= 60
    ? "B"
    : student.marks >= 40
    ? "C"
    : "D"}

</span>

</div>


<button className="viewBtn">
  CONGRATULATIONS
</button>

</div>


))}

</div>

</div>
<button className="viewBtn">
          CONGRATULATIONS
        </button>

      </div>


))}

</div>

</div>

</div>

</div>

</div>

);
}

export default Dashboard;