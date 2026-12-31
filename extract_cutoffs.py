"""Extract CAP Round I cutoffs from the official CET Cell PDF into data/cutoffs.js.
Run inside the college-finder folder: python extract_cutoffs.py cap1.pdf"""
import json, re, sys
import pdfplumber

SOURCE = "https://cappublicdocs2026.blob.core.windows.net/documents/2026ENGG_CAP1_MH_CutOff_V1.pdf"
REGIONS = {"01": "Amravati", "02": "Chhatrapati Sambhajinagar", "03": "Mumbai",
           "04": "Nagpur", "05": "Nashik", "06": "Pune", "16": "Pune"}
COLLEGE = re.compile(r"^(\d{4,5})\s*-\s*(.+)")
BRANCH = re.compile(r"^(\d{9,10}[A-Z]?)\s*-\s*(.+)")

def percentile(table, names):
    header = [re.sub(r"\s", "", c or "") for c in table[0]]
    stage1 = next((r for r in table[1:] if (r[0] or "").strip() == "I"), None)
    for name in names:
        if stage1 and name in header:
            m = re.search(r"\(([\d.]+)\)", stage1[header.index(name)] or "")
            if m and 0 <= float(m.group(1)) <= 100:
                return float(m.group(1))
    return None

rows, college, branch = {}, None, None
with pdfplumber.open(sys.argv[1]) as pdf:
    for number, page in enumerate(pdf.pages, 1):
        items = [(l["top"], l["text"].strip()) for l in page.extract_text_lines()]
        items += [(t.bbox[1], t.extract()) for t in page.find_tables()]
        for _, item in sorted(items, key=lambda x: x[0]):
            if isinstance(item, str):
                if m := BRANCH.match(item):
                    branch = m.groups()
                elif m := COLLEGE.match(item):
                    college, branch = m.groups(), None
                continue
            if not (college and branch):
                continue
            open_ = percentile(item, ["GOPENS", "GOPENH"])
            sc = percentile(item, ["GSCS", "GSCH"])
            if open_ is None and sc is None:
                continue
            code, name = college
            row = rows.setdefault(branch[0], {
                "college": name, "district": REGIONS.get(code.zfill(5)[:2], "Other"),
                "branch": branch[1], "open": None, "sc": None,
                "year": 2026, "round": 1, "source": SOURCE, "page": number})
            row["open"] = row["open"] if row["open"] is not None else open_
            row["sc"] = row["sc"] if row["sc"] is not None else sc
        page.flush_cache()
        if number % 100 == 0:
            print(f"page {number}/{len(pdf.pages)}, {len(rows)} branches")

data = [r for r in rows.values() if r["open"] is not None and r["sc"] is not None]
if len(data) < 500:
    sys.exit(f"Only {len(data)} rows found. Layout not read correctly; nothing written.")
with open("data/cutoffs.js", "w", encoding="utf-8") as f:
    f.write("module.exports = " + json.dumps(data, indent=1) + ";\n")
print(f"Wrote {len(data)} rows, {len(rows) - len(data)} skipped (no Open or SC value).")
print("Check these against the PDF:")
for r in data[::max(1, len(data) // 8)]:
    print(r["page"], r["college"], "|", r["branch"], "|", r["open"], r["sc"])
