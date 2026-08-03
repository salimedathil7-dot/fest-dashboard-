import { supabase } from "./Supabase";
export async function getHousePoints() {
  const { data: students } = await supabase
    .from("students")
    .select("*");

  const { data: scores } = await supabase
    .from("scores")
    .select("*");

  const { data: programmes } = await supabase
    .from("programmes")
    .select("*");

  if (!students || !scores || !programmes) return [];

  let housePoints = {};

  programmes.forEach((programme) => {
    const results = students.map((student) => {
      const total = scores
        .filter(
          (score) =>
            score.student_id === student.id &&
            score.programme_id === programme.id
        )
        .reduce((sum, score) => sum + Number(score.marks), 0);

      return {
        house: student.house,
        marks: total,
      };
    });

    results.sort((a, b) => b.marks - a.marks);

    const winners = results.filter((x) => x.marks > 0);

    if (winners[0]) {
      housePoints[winners[0].house] =
        (housePoints[winners[0].house] || 0) + 10;
    }

    if (winners[1]) {
      housePoints[winners[1].house] =
        (housePoints[winners[1].house] || 0) + 5;
    }

    if (winners[2]) {
      housePoints[winners[2].house] =
        (housePoints[winners[2].house] || 0) + 3;
    }
  });

 return Object.keys(housePoints)
  .filter((house) => ["red", "green"].includes(house))
  .map((house) => ({
    house,
    points: housePoints[house],
  }))
  .sort((a, b) => b.points - a.points);
}