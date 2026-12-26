# Iran PhD Computer Science & Engineering 1406 Score Calculator (Sets 2354, 2358, 2247)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live PhD 1406 Hub](https://img.shields.io/badge/Live_PhD_1406_Hub-kunkurcomputer.ir%2Fphd-0f766e.svg)](https://kunkurcomputer.ir/phd)

Zero-dependency JavaScript (ESM) and Python calculator implementing the official **1406 Iranian PhD entrance exam (regphd1406.pdf)** scoring rules — written exam date: **Friday 16 Bahman 1405 (2027-02-05)**:

- **GMAT (استعداد تحصیلی) REMOVED** across `2354` (Computer Engineering), `2358` (IT), and `2247` (Computer Science & Bioinformatics).
- **Official Written Weights:** `1` (English), `5` (Math/Core), `5` (Specialized) for `2354` & `2358`; `1-2-3` (CS) and `1-4` (Bioinformatics) for `2247`.
- **Stage-2 Simulator:** Educational track (`50%` written + `20%` CV/GPA + `30%` interview) and Research-oriented track (`30%` written + `70%` research/interview).

## Live Hub, 177 Past PhD PDFs & Official Guides

- **Main Hub (کنکور ارشد و دکتری کامپیوتر ۱۴۰۶ — 14 Free Tools & 8,123 Solved Questions):** https://kunkurcomputer.ir/
- **Full Interactive PhD 1406 Hub & Countdown:** https://kunkurcomputer.ir/phd
- **Last 45 Days PhD 1406 Sprint Plan (to Friday 16 Bahman 1405 / 2027-02-05):** https://kunkurcomputer.ir/guides/phd-computer-last-45-days-sprint-bahman-1405
- **Interactive 1406 Study Planner (PhD 16 Bahman + Master's 16 Ordibehesht):** https://kunkurcomputer.ir/study-planner
- **Official 1406 PhD Changes (GMAT Removal & 1-5-5 Weights):** https://kunkurcomputer.ir/guides/phd-computer-exam-changes-1406
- **PhD 1406 Official References & Textbooks:** https://kunkurcomputer.ir/guides/phd-computer-references-1406
- **PhD Interview Scoring Table (50/20/30) & GPA Impact:** https://kunkurcomputer.ir/guides/phd-computer-interview-scoring-and-gpa
- **177 Hosted Past PhD Exam Booklets & Keys (1391–1405):** https://kunkurcomputer.ir/guides/booklets-and-answer-keys
- **Iran CS Master's & PhD Universities Hub:** https://kunkurcomputer.ir/universities
- **75-Min PhD Apply & AI Seminar (Michigan Tech PhD, USA) + Student Audio Proof:** https://kunkurcomputer.ir/evidence#bahmani-michigan-tech
- **Anonymized Iran CS PhD & MSc Apply Dataset (1,136 Decisions, 50 Universities):** https://kunkurcomputer.ir/apply ([Open Data Repo](https://github.com/Mrostami97/iran-cs-apply-1136-open-data))
- **137 High-Frequency 1406 Syllabus Topics Hub (8,199 Questions):** https://kunkurcomputer.ir/topics
- **GitHub Pages Demo:** https://mrostami97.github.io/iran-cs-phd-1406-calculator/

## Quick Usage (Node.js)

```js
import { weightedWritten1406, stage2FinalScore } from "./phd1406.mjs";

const written = weightedWritten1406("2354", { english: 40, math: 55, specialized: 65 });
// => 58.18%
const total = stage2FinalScore({ writtenScore100: written, cvAndGpaScore20: 14, interviewScore30: 24 });
// => 67.09 / 100
```

## New Urgent 16-Bahman 1405 PhD & IT-2358 Mastery Guides on [kunkurcomputer.ir](https://kunkurcomputer.ir/)

- [**PhD 1406 Exam Card (13–15 Bahman), Preliminary Scorecard & Interview Timeline**](https://kunkurcomputer.ir/guides/phd-computer-registration-card-and-results-1406) — Complete step-by-step schedule from 16 Bahman 1405 exam day to Shahrivar final results.
- [**Computer Networks Mastery Guide (Set 1276 IT & PhD 2358)**](https://kunkurcomputer.ir/guides/it-1276-computer-networks-routing-tcp-and-security-1406) — Subnetting CIDR, TCP congestion control, OSPF/BGP & security formulas.
- [**Databases Mastery Guide (Set 1276 IT & PhD 2358)**](https://kunkurcomputer.ir/guides/it-1276-databases-transactions-acid-indexing-and-sql-1406) — 3NF/BCNF normalization, B+-Tree formulas, ACID, Conflict Serializability & Strict 2PL.
- [**75-Min US PhD Apply & AI Seminar + Verified Audio Proof (Michigan Tech PhD)**](https://kunkurcomputer.ir/evidence#bahmani-michigan-tech) · [**Free-First Courses & 8,123-Question Bank**](https://kunkurcomputer.ir/products)
