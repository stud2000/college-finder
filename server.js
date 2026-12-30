const express = require("express");
const path = require("path");
const rows = require("./data/cutoffs");

const app = express();
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/cutoffs", (req, res) => {
  const { path: route, district, branch, year, score } = req.query;
  const max = Number(score);
  res.json(rows.filter(r =>
    (!route || r.path === route) &&
    (!district || r.district === district) &&
    (!branch || r.branch === branch) &&
    (!year || String(r.year) === year) &&
    (!score || r.cutoff <= max)
  ));
});

app.listen(process.env.PORT || 3000, () => console.log("Server running"));
