import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Seo from "../Seo";
// Particles removed — see About.js for rationale.

import { AiOutlineDownload } from "react-icons/ai";
import { HiOutlineBriefcase, HiOutlineAcademicCap } from "react-icons/hi";
import {
  FaBrain,
  FaCode,
  FaCloud,
  FaAward,
  FaCheckCircle,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaProjectDiagram,
} from "react-icons/fa";
import { SiApachemaven, SiLeetcode } from "react-icons/si";

/**
 * Resume — "Career Overview"
 * ----------------------------------------------------------------------------
 * The user explicitly asked: *"in resume section display on frontend whatever
 * I have done, not like able to download a copy or something just a complete
 * overview, and yeah if asked to download just give the resume for SDE 1"*.
 *
 * So this page is now a content-driven, scrollable career overview — no PDF
 * iframe (which was slow to load and felt like a fallback). The "Download CV"
 * buttons link to the same-origin 1-page PDFs below.
 *
 * IA of this page:
 *   1. Identity strip + Download CV
 *   2. Experience timeline (MAQ → RecruitCRM → CEERAS)
 *   3. Open Source & Systems (boot-usage, DhrLang, AI-Court summary)
 *   4. Certifications grid
 *   5. Achievements (LeetCode Knight, SIH 2024 Top 50, ISC 96.75%)
 *   6. Education
 */

// Self-hosted 1-page PDFs, pinned by SHA-256 in resume/pdf-manifest.json
// (checked in CI by tools/check-resume-pdf-drift.js).
// Hosted same-origin so corp firewalls that block Google Drive still serve them.
const RESUME_PDF_GENERAL = "/resume/Dhruv_Rastogi_Resume.pdf";
const RESUME_PDF_BACKEND = "/resume/Dhruv_Rastogi_Backend.pdf";
// Kept as a final fallback; the primary download is the same-origin PDF above.
const RESUME_PDF = RESUME_PDF_GENERAL;

// ---------- DATA ----------------------------------------------------------
// Pulled directly from the resume content the user shared. If a fact isn't
// in the resume, it's not on this page.

const EXPERIENCE = [
  {
    id: "maq-software-engineer-1",
    company: "MAQ Software",
    role: "Software Engineer I",
    location: "On-site · India",
    period: "Jun 2026 - Present",
    promotion: "Promoted from Associate Software Engineer",
    stack: [
      "Java 21",
      "Spring Boot",
      "REST APIs",
      "SQL",
      "Caching",
      "Rate Limiting",
      "JUnit",
      "Mockito",
    ],
    bullets: [
      "Develop Java/Spring Boot services for an internal business platform handling approximately 1 million requests per day, with APIs processing 1–1,000 records per call and responding in under one second.",
      "Reduced database load through caching, rate limiting, CDN delivery and SQL query optimization.",
      "Wrote 293 unit and functional tests and collaborated directly with business stakeholders to define and deliver features.",
    ],
  },
  {
    id: "maq-associate-software-engineer",
    company: "MAQ Software",
    role: "Associate Software Engineer",
    location: "On-site · India",
    period: "Nov 2025 - Jun 2026",
    stack: [
      "Java",
      "Spring Boot",
      "C# / .NET",
      "React",
      "RAG",
      "Multi-agent Systems",
      "Retrieval & Indexing",
      "Agent Orchestration",
    ],
    bullets: [
      "Contributed to Java/Spring Boot microservices for an internal business application, helping structure backend functionality.",
      "Owned development of an internal RAG-based, multi-agent slide-deck application using C#/.NET and React, covering retrieval and indexing, agent orchestration, template mapping, evaluation and deployment.",
      "Collaborated directly with business stakeholders on client-facing and business-facing application features.",
    ],
  },
  {
    id: "recruitcrm-intern",
    company: "RecruitCRM",
    role: "Associate Software Engineer Intern",
    location: "Internship · Remote",
    period: "Aug 2025 - Oct 2025",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "MySQL",
      "Spring Security",
      "JUnit",
      "Mockito",
      "Vue.js",
      "TypeScript",
    ],
    bullets: [
      "Built 15–20 Java/Spring Boot REST API endpoints using Spring Data JPA, Hibernate and MySQL.",
      "Implemented authentication and role-based access control using Spring Security, and developed responsive Vue.js / TypeScript interfaces.",
      "Wrote JUnit and Mockito tests, optimized SQL queries and API execution paths, and participated in Git pull requests and code reviews.",
    ],
  },
  {
    id: "ceeras-intern",
    company: "CEERAS",
    role: "Software Engineer Intern",
    location: "Internship · Remote",
    period: "Feb 2025 - Jun 2025",
    stack: [
      "Java",
      "Microservices",
      "Asynchronous Processing",
      "Redis",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
    ],
    bullets: [
      "Built features for a distributed bidding system using asynchronous processing and Redis caching.",
      "Used Docker, Kubernetes and GitHub Actions for application delivery and CI/CD.",
      "Collaborated within a 15-member engineering team during development and delivery.",
    ],
  },
];

// Pull requests merged into repositories owned by other people. Every entry is
// a real merged PR with a direct link, so a reader can check the claim in one
// click. Ordered by how hard the work is to fake, not by recency.
//
// NOTE ON PHRASING: uutils/coreutils is Ubuntu's default coreutils, and that is
// worth saying about *the project*. It is not a claim about this code shipping
// in any distro — none of these four patches are in the release Ubuntu ships
// today. Keep the distro name out of any sentence that also carries a PR count
// or a first-person possessive.
const UPSTREAM = [
  {
    repo: "uutils/coreutils",
    pr: 14885,
    href: "https://github.com/uutils/coreutils/pull/14885",
    title: "numfmt: escape the format in --format error messages",
    blurb:
      "numfmt interpolated the --format argument into its error messages verbatim, so control characters in a bad format could split or move the terminal output. The format is now quoted with uucore's C quoting style; ordinary formats read exactly as before. Two regression tests, behaviour compared against GNU numfmt. Merged by Sylvestre Ledru.",
    color: "#f97316",
  },
  {
    repo: "uutils/coreutils",
    pr: 13731,
    href: "https://github.com/uutils/coreutils/pull/13731",
    title: "chmod: only report umask-curtailed modes for option-like operands",
    blurb:
      "Closed an issue open since February 2022 — four and a half years. GNU reports a umask conflict only when the mode was spelled like an option (a leading-hyphen argument left of any --); uutils reported it for every mode. The permission bits were already correct, so the entire defect was the message and the exit status. Merged by Sylvestre Ledru, who runs the project.",
    color: "#f97316",
  },
  {
    repo: "uutils/coreutils",
    pr: 13719,
    href: "https://github.com/uutils/coreutils/pull/13719",
    title: "test: fix comparison of integers wider than i128",
    blurb:
      "uutils test refused integers too wide for i128 — printing 'invalid integer' and exiting 2 — where GNU compares them correctly. A refusal, not a wrong answer: a script that ran fine under GNU failed outright under a drop-in replacement. All six integer operators were affected. Now parsed as sign plus decimal digits and compared on sign, digit count, then bytewise, with no width limit.",
    color: "#f97316",
  },
  {
    repo: "uutils/coreutils",
    pr: 13718,
    href: "https://github.com/uutils/coreutils/pull/13718",
    title: "join: apply the -e filler to empty output fields",
    blurb:
      "POSIX specifies -e as replacing empty output fields, and GNU substitutes when a field is absent or present-but-zero-length. uutils applied it only when the field index ran past the end of the line, so blank lines and empty columns silently stayed blank. Verified against GNU coreutils 8.32 across three command shapes.",
    color: "#f97316",
  },
  {
    repo: "spring-projects/spring-boot",
    pr: 50779,
    href: "https://github.com/spring-projects/spring-boot/pull/50779",
    title: "Application-managed JUL bridge handler should only be removed if installed",
    blurb:
      "Spring Boot installs a java.util.logging bridge handler only when the application is not managing JUL itself, but cleanUp() removed it whenever the bridge class was merely on the classpath — tearing down a handler it never installed. Now tracked and removed only when Spring Boot installed it, making install and uninstall symmetric. Merged by Stéphane Nicoll.",
    color: "#6db33f",
  },
  {
    repo: "github/spec-kit",
    pr: 3413,
    href: "https://github.com/github/spec-kit/pull/3413",
    title: "feat(git-extension): add configurable Conventional Commit support",
    blurb:
      "Added opt-in Conventional Commit support to the git extension of GitHub's Spec-Driven Development toolkit: +724 / -9 across 7 files.",
    color: "#2f81f7",
  },
  {
    repo: "github/spec-kit",
    pr: 3724,
    href: "https://github.com/github/spec-kit/pull/3724",
    title: "Update Architecture Guard extension to v1.13.1",
    blurb:
      "A version and manifest bump for the Architecture Guard extension in the spec-kit catalog, listed for completeness rather than weight.",
    color: "#2f81f7",
  },
  {
    repo: "qdrant/java-client",
    pr: 128,
    href: "https://github.com/qdrant/java-client/pull/128",
    title: "docs: use {@code} instead of {@link} for primitive types in factory Javadoc",
    blurb:
      "A documentation-only fix, included here for completeness rather than weight. {@link} cannot resolve a primitive type, so these tags emitted 'reference not found' warnings and rendered as broken links in the published API reference. 8 occurrences across 5 files; no behaviour or API change.",
    color: "#8b8b8b",
  },
];

const OPEN_SOURCE = [
  {
    title: "github/spec-kit — Merged Contribution",
    tag: "Open Source · github/spec-kit",
    href: "https://github.com/github/spec-kit/pull/3413",
    blurb:
      "PR #3413, merged into github/spec-kit — GitHub's MIT-licensed Spec-Driven Development toolkit. Added configurable Conventional Commit support to the git extension: +724 / -9 across 7 files.",
    icon: FaGithub,
    color: "#2f81f7",
  },
  {
    title: "EARS for Spec Kit — Requirements Extension",
    tag: "Open Source · github/spec-kit catalog",
    href: "https://github.com/github/spec-kit/blob/main/docs/community/extensions.md",
    blurb:
      "An extension for GitHub's Spec Kit that authors, lints, and converts requirements using EARS syntax through three opt-in commands writing under .specify/ears/. Author of spec-kit-ears v1.0.0, listed under dhruv-15-03 in github/spec-kit's community catalog.",
    icon: FaGithub,
    color: "#a371f7",
  },
  {
    title: "boot-usage — Spring Boot Actuator Starter",
    tag: "Open Source · Apache-2.0",
    href: "https://github.com/dhruv-15-03/boot-usage",
    blurb:
      "An opt-in Spring Boot starter for starter-level dependency usage analysis: it classifies each starter on the classpath as used, unused or indeterminate from the auto-configuration condition report, and serves the report at /actuator/bootusage. Apache-2.0, distributed via JitPack.",
    icon: SiApachemaven,
    color: "#c71a36",
  },
  {
    title: "DhrLang — Statically-Typed JVM Language",
    tag: "Personal · Compiler · v4.0.2",
    href: "https://github.com/dhruv-15-03/DhrLang",
    blurb:
      "JVM-hosted language built end-to-end with three execution backends (AST · IR · bytecode), generics, multi-dim arrays, JSON diagnostics, an LSP server, a VS Code extension and an experimental EVM backend. 38 GitHub releases, latest v4.0.2; 1,491 tests, 0 failures (CI, 7 Sep 2026), with JaCoCo coverage and PIT mutation testing in CI.",
    icon: FaCode,
    color: "#bf5af2",
  },
  {
    title: "AI-Court — Legal Prediction Platform",
    tag: "Academic · Java + Python + React",
    href: "https://github.com/dhruv-15-03/AI-CourtRoom",
    blurb:
      "Two GitHub repos: AI-court-AI (a Python ML core — a 91.8%-accurate scikit-learn outcome classifier with semantic precedent retrieval, confidence-based abstention and drift monitoring) and AI-CourtRoom (a Java + React app shell). Live on Vercel.",
    icon: FaBrain,
    color: "#00d4ff",
  },
  {
    title: "AlgoVisualizer — In-Browser ML Algorithm Lab",
    tag: "Personal · React + TS + WebAssembly",
    href: "https://github.com/dhruv-15-03/AlgoVisualizer",
    blurb:
      "25 machine-learning algorithms running fully in the browser via Pyodide (CPython + NumPy compiled to WebAssembly) — no backend. React + TypeScript + Vite, with a Web Worker, step-by-step trace playback, 20 built-in datasets, and an Algorithm Race mode. MIT, live on Vercel.",
    icon: FaProjectDiagram,
    color: "#22c55e",
  },
];

const CERTIFICATIONS = [
  "Microsoft Certified: DevOps Engineer Expert (AZ-400)",
  "Microsoft Certified: Azure Developer Associate (AZ-204)",
  "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
  "Microsoft Certified: SQL AI Developer Associate",
  "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
  "Microsoft Certified: Agentic AI Business Solutions Architect",
  "GitHub Copilot Certification (Microsoft Learn)",
  "Oracle Cloud Infrastructure 2025 Certified Developer Professional",
  "Oracle Cloud Infrastructure 2025 Certified DevOps Professional",
  "Oracle Cloud Infrastructure 2025 Certified Observability Professional",
  "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
  "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
  "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
];

const ACHIEVEMENTS = [
  {
    label: "LeetCode Knight",
    detail: "1,200+ solved · contest rating ~2080 · top ~1.7%",
    icon: SiLeetcode,
    color: "#ffa116",
  },
  {
    label: "Smart India Hackathon 2024",
    detail: "Top 50 teams nationally",
    icon: FaAward,
    color: "#00d4ff",
  },
  {
    label: "ISC Class XII",
    detail: "96.75% — Rank 1 on Campus",
    icon: FaAward,
    color: "#bf5af2",
  },
  {
    label: "Open Source Impact",
    detail: "8 PRs merged upstream · spec-kit catalog author",
    icon: FaAward,
    color: "#ff6b9d",
  },
];

// ---------- HELPER COMPONENTS --------------------------------------------

const Pill = ({ icon: Icon, color, children }) => (
  <div className="resume-pill" style={{ borderColor: `${color}55`, color }}>
    {Icon && <Icon />}
    {children}
  </div>
);

const TimelineItem = ({ item, index }) => (
  <div className="timeline-item">
    <div className="timeline-dot" />

    <div className="timeline-card">
      <div className="timeline-period">{item.period}</div>

      <h3 className="timeline-role">
        {item.role}
        <span className="timeline-at"> · {item.company}</span>
      </h3>

      {item.promotion && (
        <div className="timeline-location">
          <FaAward style={{ marginRight: "6px" }} />
          {item.promotion}
        </div>
      )}

      <div className="timeline-location">{item.location}</div>

      <div className="timeline-stack">
        {item.stack.map((s) => (
          <span className="project-tag" key={s}>
            {s}
          </span>
        ))}
      </div>

      <ul className="timeline-bullets">
        {item.bullets.map((b, i) => (
          <li key={i}>
            <FaCheckCircle
              className="bullet-icon"
              aria-hidden="true"
            />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// ---------- PAGE ---------------------------------------------------------

function ResumeNew() {
  return (
    <div>
      <Seo
        title="Career — Dhruv Rastogi"
        description="Dhruv Rastogi's career overview — experience, open-source projects, certifications, achievements, and education. Full Stack / Backend / AI engineer."
        path="/resume"
      />
      <Container fluid className="resume-section">
        {/* Sticky right-rail TOC — minimal markup, big scannability win.
            Hidden < 1280px (handled in CSS) so it never crowds tablet/mobile. */}
        <nav className="resume-toc" aria-label="Career sections">
          <div className="resume-toc-label">On this page</div>
          <ul>
            {[
              ["experience", "Experience"],
              ["upstream", "Merged Upstream"],
              ["open-source", "Open Source"],
              ["certifications", "Certifications"],
              ["achievements", "Achievements"],
              ["education", "Education"],
              ["contact", "Contact"],
            ].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>


        {/* ===== HEADER ===== */}
        <Container>
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <div className="resume-eyebrow">Career Overview</div>
            <h1 className="resume-h1">
              The full <span className="purple">story</span>, on one page.
            </h1>
            <p className="resume-sub">
              Software Engineer I at MAQ Software (November 2025–present), having progressed from Associate Software Engineer in June 2026. Previously completed two software engineering internships at RecruitCRM and CEERAS.
              Beyond professional experience, I have eight merged upstream contributions across open-source projects, a VS Code extension featured in GitHub's Spec Kit community catalog, and a Spring Boot Actuator starter published on JitPack. I also independently built DhrLang, a statically typed JVM language and compiler with an experimental EVM backend, currently at v4.0.2.
            </p>

            {/* Identity strip */}
            <Row style={{ justifyContent: "center", marginTop: "32px" }}>
              <Col md={10} lg={9}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "14px",
                    flexWrap: "wrap",
                  }}
                >
                  <Pill icon={FaCode} color="#bf5af2">
                    Backend & Cloud-Native
                  </Pill>
                  <Pill icon={FaBrain} color="#00d4ff">
                    AI / LLM Systems
                  </Pill>
                  <Pill icon={FaCloud} color="#ff6b9d">
                    Azure · Docker · K8s
                  </Pill>
                  <Pill icon={SiApachemaven} color="#00ff88">
                    Open Source on GitHub
                  </Pill>
                </div>
              </Col>
            </Row>

            {/* "Looking for" block — the 2-sentence summary a recruiter wants
                in their first 8 seconds. Role bands + work arrangement. No
                hardcoded availability window: it goes stale on every notice-period
                change, and the previous fixed window contradicted the 0-month
                notice period stated on live applications. */}
            <div className="resume-looking-for">
              <strong>Looking for</strong> SDE-1 · SDE-2 · Backend · AI Systems roles.
              <span> Remote, hybrid, or relocation.</span>
            </div>

            {/* Download CTAs — self-hosted PDFs. Primary is the general
                full-stack + applied-AI CV; secondary is the Backend/Java
                variant for Spring Boot-heavy targets. */}
            <div style={{ marginTop: "28px" }}>
              <Button
                href={RESUME_PDF_GENERAL}
                target="_blank"
                rel="noreferrer"
                className="resume-download"
              >
                <AiOutlineDownload style={{ fontSize: "1.4em" }} />
                Download CV
              </Button>
              <Button
                href={RESUME_PDF_BACKEND}
                target="_blank"
                rel="noreferrer"
                className="resume-download resume-download-secondary"
                style={{ marginLeft: "12px" }}
              >
                <AiOutlineDownload style={{ fontSize: "1.4em" }} />
                Backend / Java variant
              </Button>
              <div className="resume-download-note">
                One-page PDFs · same-origin (no Drive dependency) · ATS-clean
              </div>
            </div>
          </div>
        </Container>

        {/* ===== EXPERIENCE ===== */}
        <Container id="experience" className="resume-block">
          <div className="resume-section-head">
            <HiOutlineBriefcase className="resume-section-icon" />
            <div>
              <h2 className="resume-section-title">Experience</h2>
              <p className="resume-section-sub">
                What I built and owned, and where.
              </p>
            </div>
          </div>

         <div className="timeline">
           {EXPERIENCE.map((item, index) => (
             <TimelineItem
               key={item.id}
               item={item}
               index={index}
             />
           ))}
         </div>
        </Container>

        {/* ===== MERGED UPSTREAM ===== */}
        <Container id="upstream" className="resume-block">
          <div className="resume-section-head">
            <FaGithub className="resume-section-icon" />
            <div>
              <h2 className="resume-section-title">Merged Upstream</h2>
              <p className="resume-section-sub">
                Eight pull requests merged into repositories I don&apos;t
                maintain, each reviewed and merged by that project&apos;s own
                maintainers. uutils/coreutils is the Rust rewrite of GNU
                coreutils that Ubuntu ships by default.
              </p>
            </div>
          </div>

          <Row>
            {UPSTREAM.map(({ repo, pr, href, title, blurb, color }) => (
              <Col md={6} key={`${repo}#${pr}`} style={{ marginBottom: "24px" }}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="oss-card"
                  style={{ borderColor: `${color}33` }}
                >
                  <div className="oss-icon" style={{ color }}>
                    <FaGithub />
                  </div>
                  <div className="oss-tag">
                    {repo} · #{pr}
                  </div>
                  <h3 className="oss-title">{title}</h3>
                  <p className="oss-blurb">{blurb}</p>
                  <div className="oss-link">View the pull request →</div>
                </a>
              </Col>
            ))}
          </Row>
        </Container>

        {/* ===== OPEN SOURCE & SYSTEMS ===== */}
        <Container id="open-source" className="resume-block">
          <div className="resume-section-head">
            <FaCode className="resume-section-icon" />
            <div>
              <h2 className="resume-section-title">Open Source & Systems</h2>
              <p className="resume-section-sub">
                The artifacts I'd point at in an interview.
              </p>
            </div>
          </div>

          <Row>
            {OPEN_SOURCE.map(({ title, tag, href, blurb, icon: Icon, color }) => (
              <Col md={4} key={title} style={{ marginBottom: "24px" }}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="oss-card"
                  style={{ borderColor: `${color}33` }}
                >
                  <div className="oss-icon" style={{ color }}>
                    <Icon />
                  </div>
                  <div className="oss-tag">{tag}</div>
                  <h3 className="oss-title">{title}</h3>
                  <p className="oss-blurb">{blurb}</p>
                  <div className="oss-link">View on GitHub →</div>
                </a>
              </Col>
            ))}
          </Row>
        </Container>

        {/* ===== CERTIFICATIONS ===== */}
        <Container id="certifications" className="resume-block">
          <div className="resume-section-head">
            <FaAward className="resume-section-icon" />
            <div>
              <h2 className="resume-section-title">Certifications</h2>
              <p className="resume-section-sub">
                Issuer-verified credentials (Microsoft Learn, Oracle University).
              </p>
            </div>
          </div>

          <Row>
            {CERTIFICATIONS.map((c) => (
              <Col md={6} lg={4} key={c} style={{ marginBottom: "16px" }}>
                <div className="cert-row">
                  <FaCheckCircle className="cert-check" />
                  <span>{c}</span>
                </div>
              </Col>
            ))}
          </Row>
        </Container>

        {/* ===== ACHIEVEMENTS ===== */}
        <Container id="achievements" className="resume-block">
          <div className="resume-section-head">
            <FaAward className="resume-section-icon" />
            <div>
              <h2 className="resume-section-title">Achievements</h2>
              <p className="resume-section-sub">
                Things I'm honestly proud of.
              </p>
            </div>
          </div>

          <Row>
            {ACHIEVEMENTS.map(({ label, detail, icon: Icon, color }) => (
              <Col md={6} lg={3} key={label} style={{ marginBottom: "20px" }}>
                <div
                  className="achievement-card"
                  style={{ borderColor: `${color}40` }}
                >
                  <div className="achievement-icon" style={{ color }}>
                    <Icon />
                  </div>
                  <div className="achievement-label">{label}</div>
                  <div className="achievement-detail">{detail}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>

        {/* ===== EDUCATION ===== */}
        <Container id="education" className="resume-block">
          <div className="resume-section-head">
            <HiOutlineAcademicCap className="resume-section-icon" />
            <div>
              <h2 className="resume-section-title">Education</h2>
              <p className="resume-section-sub">Completed June 2026 alongside three engineering roles.</p>
            </div>
          </div>

          <div className="edu-card">
            <div>
              <h3 className="edu-degree">
                B.Tech, Computer Science & Engineering{" "}
                <span className="purple">(AI)</span>
              </h3>
              <div className="edu-school">MIET / AKTU, India · June 2026</div>
            </div>
            <div className="edu-grade">8.55 / 10</div>
          </div>
        </Container>

        {/* ===== CONTACT FOOTER ===== */}
        <Container id="contact" className="resume-block" style={{ paddingBottom: 60 }}>
          <div className="resume-cta">
            <h3>Ready to talk?</h3>
            <p>
              I'm open to{" "}
              <span className="purple">SDE-1 · SDE-2 · Backend · AI Systems</span>{" "}
              roles — fully remote, hybrid, or relocation.
            </p>
            <div className="resume-cta-actions">
              <a
                href="mailto:dhruvrastogi2004@gmail.com"
                className="cta cta-primary"
              >
                <FaEnvelope /> Email me
              </a>
              <a
                href="https://www.linkedin.com/in/dhruv-rastogi-3b744032b/"
                target="_blank"
                rel="noreferrer"
                className="cta cta-ghost"
              >
                <FaLinkedin /> LinkedIn
              </a>
              <a
                href="https://github.com/dhruv-15-03"
                target="_blank"
                rel="noreferrer"
                className="cta cta-ghost"
              >
                <FaGithub /> GitHub
              </a>
              <a
                href={RESUME_PDF}
                target="_blank"
                rel="noreferrer"
                className="cta cta-ghost"
              >
                <AiOutlineDownload /> Download CV
              </a>
            </div>
          </div>
        </Container>
      </Container>
    </div>
  );
}

export default ResumeNew;
