# Kushal Gupta — Personal Portfolio

Production-ready personal portfolio website for **Kushal Gupta** (Software Engineer | Backend & Full-Stack Developer).

Live Site: [https://kushalgupta02.github.io](https://kushalgupta02.github.io)

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## Features

- **Dark Technical Developer Aesthetic**: Near-black background (`#050608`), subtle grid texture, cyan accents, and responsive glass cards.
- **Hero & Diagnostics**: Software Engineer positioning, interactive profile terminal snippet, verified engineering metrics (`250+` DSA problems solved, `12.95x` PRM speedup, `8.64` CGPA, `AIR 739`), and 1-click **Resume (PDF)** access.
- **Work Experience (IBM)**: Details backend Flask REST API engineering, OpenCV preprocessing, multi-stage segmentation, and Grad-CAM visual overlay generation.
- **Featured Engineering Projects**:
  - **AI HR Resume & LinkedIn Shortlisting Agent**: Asynchronous FastAPI, PostgreSQL (`asyncpg`, Alembic), Next.js TypeScript, Docker Compose, JWT auth, batch PDF/DOCX ingestion, and ReportLab exports.
  - **GrievSetu**: Dual React (Vite) portals, 20+ FastAPI REST endpoints, SQLAlchemy (MySQL/SQLite), PyJWT token-version invalidation, SLA routing, conflict flagging, and streaming `.xlsx` exports.
  - **MediRoute**: Autonomous hospital delivery robot PRM motion planner (`SciPy cKDTree`, `NetworkX`, `CoppeliaSim ZeroMQ API`, `OMPL`, `unittest`) with `<0.01s` dynamic refresh and `12.95x` speedup.
  - **NeuroMap**: 5-stage OpenCV MRI segmentation and Grad-CAM explainability web application ([Live Demo](https://brain-tumour-neuro.vercel.app/)).
  - **Smart Library Management System**: 26-class modular Java Swing desktop application with 3-role RBAC and normalized 4-table MySQL JDBC persistence.
- **Research Work**: *A Hybrid Deep Learning Approach for Grievance Classification in Digital Governance Systems* — **ICT4SD 2026** Conference Paper.
- **Skills & Credentials**: Languages, Backend & Web Frameworks, Databases & ORMs, CS Fundamentals & Security, DevOps & Developer Tools, Applied AI & Scientific Stack, plus Oracle OCI, Stanford, Forage, SIH 2025, and Coding World Cup credentials.

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build Static Export

```bash
npm run build
```

Static assets are generated in `./out` and automatically deployed to GitHub Pages via `.github/workflows/deploy.yml`.
