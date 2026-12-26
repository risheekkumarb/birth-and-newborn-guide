# Birth, Labor & Newborn Care — Interactive Learning Hub

A static, mobile-friendly, visual learning website and interactive master checklist unifying three childbirth and newborn preparation guides:

1. **Labor Management Class (`labor-class.html`)** — Complete 2-day workshop with Pooja: **Day 1 (14 Nov, 12 intervals · [YouTube Recording](https://youtu.be/eVjF8W_RdVE))** covering pelvis anatomy & OA/OP diagrams, 60-second contraction ocean-wave curve, 7 cardinal movements, labor hormones, C-section 7 layers, Bishop Score, 4 induction methods, tear degrees, and 3-to-9 o'clock perineal massage + **Day 2 (15 Nov, 17 intervals · [YouTube Recording](https://youtu.be/55kescoCU4s))** covering medical pain relief & 6–7 cm cutoff, epidural cascade SVG, peanut-ball positioning, tailbone horseshoe hack, Dates/Raspberry leaf tea/exercise prep, 4 breathing techniques, partner relief moves, interactive Ice-Cube contraction practice timer, Dilation Station, two-phase pushing, water birth centers in India, and Betadine sitz baths—with 1-click timestamp jump links on every 10-minute module.
2. **Pre-Hospital Couple Decisions & Hospital Timing (`couple-decisions.html`)** — Week 34 OB/GYN alignment workbook with persistent couple status & OB notes, epidural cutoff visual, traffic-light hospital timing guide (Stay Home / Head In / Rush Immediately), and an interactive symptom triage checker.
3. **Post-Birth & Newborn Care Master Guide (`post-birth-care.html`)** — Nurse-verified synthesis of Mama Nurse Tina, Kara the Baby Nurse, and *Why Didn't I Learn All This Parent Stuff Sooner?* featuring an interactive 28-day recovery timeline, safe-sleep room schematic, night-shift blueprints, 13 baby holding/burping/breastfeeding postures, Triangle-Test bottle visual, Tina vs. Kara comparison table, filterable product timing matrix, and 27 curated YouTube videos.
4. **Final Master Checklist (`checklist.html`)** — Chronological interactive checklist across 5 phases (Weeks 28–34 through First 28 Days Home) with `localStorage` persistence, category/status filters, custom items, JSON export/import between partners, and print/PDF support.

## Features
- **Zero build step** — Pure HTML, CSS, and vanilla JavaScript ready for GitHub Pages or offline viewing.
- **2 a.m. Night Mode** — Low-light dark reading toggle persisted across pages.
- **Print-ready** — Clean `@media print` styles for printing the birth plan or master checklist.

## Local Preview
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.
