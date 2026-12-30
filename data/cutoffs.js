// MHT-CET CAP Round I closing percentiles, 2026-27, State CET Cell Maharashtra.
// General Open (GOPENS/GOPENH) and General SC (GSCS/GSCH) seats only.
const source = "https://cappublicdocs2026.blob.core.windows.net/documents/2026ENGG_CAP1_MH_CutOff_V1.pdf";
const data = [
  ["Government College of Engineering, Amravati","Amravati",["Civil",91.79,85.69],["Computer Science",97.45,94.09],["IT",96.39,92.41],["Electrical",93.94,90.97],["E&TC",95.61,92.63],["Instrumentation",90.84,84.38],["Mechanical",93.16,87.65]],
  ["Government College of Engineering, Yavatmal","Yavatmal",["Civil",80.17,72.06],["Computer",87.26,81.97],["Electrical",79.00,69.81],["E&TC",83.10,74.81],["Mechanical",76.80,64.15]],
  ["SSGMCE, Shegaon","Buldhana",["Computer Science",93.86,86.60],["IT",92.48,85.69],["Electrical",88.25,81.25],["E&TC",90.86,81.93],["Mechanical",87.90,78.02]],
  ["Prof. Ram Meghe Institute, Amravati","Amravati",["Civil",75.93,71.91],["Computer Science",89.97,87.03],["IT",87.47,83.43],["AI & Data Science",85.99,83.43],["E&TC",85.17,78.95],["Mechanical",77.26,69.03]],
  ["Sipna College of Engineering, Amravati","Amravati",["Civil",69.17,63.53],["Computer Science",84.47,79.47],["IT",82.35,77.26],["E&TC",79.26,73.90],["Mechanical",73.21,67.46]],
  ["Mauli College of Engineering, Shegaon","Buldhana",["Civil",70.42,52.49],["Computer Science",84.41,76.50]]
];
module.exports = data.flatMap(([college, district, ...branches]) =>
  branches.map(([branch, open, sc]) => ({ college, district, branch, open, sc, year: 2026, round: 1, source })));
