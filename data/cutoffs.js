// Demo data only: made-up colleges and cutoffs.
const colleges = [["Sample College A","Pune"],["Sample College B","Pune"],["Sample College C","Nashik"]];
const paths = { diploma: 88, degree12: 92, degreeDiploma: 85 };
const rows = [];
colleges.forEach(([college, district], i) => {
  for (const [path, base] of Object.entries(paths))
    for (const year of [2025, 2026])
      for (const round of [1, 2, 3, 4])
        rows.push({ college, district, branch: "Computer Engineering", path, year, round, category: "Open",
          cutoff: base - i * 5 - (round - 1) + (year - 2025), placementRate: null });
});
module.exports = rows;
