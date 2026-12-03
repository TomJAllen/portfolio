import type { Metadata } from "next";
import ThemeToggle from "@/components/ThemeToggle";

const EMAIL = "hello@tomjallen.me";

export const metadata: Metadata = {
  title: "Work with Tom J Allen | AI platform & ontology, Sydney",
  description:
    "Tom J Allen turns complex businesses into coherent models that AI platforms can be built on: ontology, knowledge graphs and platform standards, with twelve years across biotechnology, data protection, cyber security, engineering and product.",
  alternates: { canonical: "/work-with-me" },
};

const fit = [
  {
    title: "Principal, AI platform or ontology",
    text: "Owning the model at the heart of an AI platform: the ontology, the rules and the standards every team and agent builds against.",
  },
  {
    title: "Head of Platform",
    text: "Leading the platform and model product, with enough depth to make the design calls and enough range to bring the business with it.",
  },
  {
    title: "Where",
    text: "AI companies and tech-forward startups and scale-ups. Sydney, or remote.",
  },
];

const proof = [
  {
    org: "Decidr",
    lines: [
      "Wrote the canon the platform is built against: a sprawling body of overlapping, often contradictory thinking distilled into a small set of primitives, constructs and falsifiable rules, cutting the model's complexity by nearly 90% while keeping its fidelity and performance.",
      "Took it from paper to production with the core engineering team: a live event-sourced workflow and decision engine, with decision views and full provenance.",
      "Built a live register that tracks every rule, term and product decision as it evolves.",
      "Coached two UTS master's teams to the standout dashboards of their cohort, on a synthetic organisation dataset I designed with them and our data scientists.",
    ],
  },
  {
    org: "KOKO",
    lines: [
      "Joined as a full-stack developer, then took over as Head of Digital when the launch needed getting in order: two months before the House of KOKO opened, I re-baselined the roadmap with the exec team and shipped the members' web app in time, with about 800 members onboarded in the first month.",
      "Ran an offshore team of seven and an internal team of three across digital properties for five business lines.",
    ],
  },
  {
    org: "9ine Consulting",
    lines: [
      "Turned a consultancy service into The 9ine App: set up the development team in India in person, shipped the MVP within six months and moved 10% of clients onto subscription within a year of launch.",
      "Before that, wrote a published report on data protection drawing on organisations in more than 50 countries.",
    ],
  },
];

const roles = [
  { org: "Decidr", place: "Sydney", role: "Ontology & Standards Manager", when: "2026 – now" },
  { org: "Decidr", place: "Sydney", role: "Product Manager", when: "2025 – 2026" },
  { org: "Freelance", place: "Sydney", role: "Digital Product Consultant", when: "2024 – 2025" },
  { org: "Subscribed", place: "Sydney & London", role: "Co-founder", when: "2023 – 2024" },
  { org: "KOKO", place: "London", role: "Head of Digital (earlier Full Stack Developer)", when: "2022 – 2023" },
  { org: "Le Wagon", place: "London", role: "Teaching Assistant", when: "2022 – 2023" },
  { org: "9ine Consulting", place: "London", role: "Product Manager; Data Protection Consultant; PMO", when: "2017 – 2021" },
  { org: "Paraytec", place: "York", role: "Applications Scientist", when: "2014 – 2017" },
];

const education = [
  { name: "Le Wagon", detail: "Full-stack web development bootcamp", when: "2021" },
  { name: "University of York", detail: "MSc Bioscience Technology, Distinction", when: "2014" },
  { name: "Aberystwyth University", detail: "BSc Biology, 2:1 (first-class dissertation)", when: "2012" },
];

export default function WorkWithMe() {
  return (
    <>
      <header className="strip strip-static">
        <a className="wordmark named" href="/" aria-label="Tom J Allen, home">
          <span className="wm-a">
            TJA
            <i aria-hidden="true" />
          </span>
          <span className="wm-b" aria-hidden="true">
            Tom J Allen
          </span>
        </a>
        <div className="strip-right">
          <ThemeToggle />
          <a className="ask" href={`mailto:${EMAIL}`}>
            Email me
          </a>
        </div>
      </header>

      <main className="page">
        <section className="band hero-band" aria-labelledby="wwm-h">
          <h1 id="wwm-h">Work with me</h1>
          <div className="band-body">
            <p className="lead">
              I turn complex businesses into coherent, buildable models, the kind AI platforms can
              stand on, and I lead through design judgement and craft standards.
            </p>
            <p className="section-intro">
              Twelve years across biotechnology, data protection, cyber security, engineering and product. That mix is
              the point: a scientist&rsquo;s habit of making ideas testable, and enough hands-on
              build to know what an engineer needs to hear.
            </p>
          </div>
        </section>

        <section className="band" aria-labelledby="fit-h">
          <h2 id="fit-h">Where I fit best</h2>
          <dl className="band-body pairs">
            {fit.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="band" aria-labelledby="proof-h">
          <h2 id="proof-h">What I&rsquo;ve done</h2>
          <div className="band-body proof">
            {proof.map((p) => (
              <div key={p.org} className="proof-org">
                <h3>{p.org}</h3>
                <ul>
                  {p.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="band" aria-labelledby="exp-h">
          <h2 id="exp-h">Experience</h2>
          <ol className="band-body timeline">
            {roles.map((r) => (
              <li key={r.org + r.role}>
                <span className="tl-when">{r.when}</span>
                <span>
                  <b>{r.role}</b>, {r.org} <span className="role-meta">{r.place}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="band" aria-labelledby="edu-h">
          <h2 id="edu-h">Education</h2>
          <ol className="band-body timeline">
            {education.map((e) => (
              <li key={e.name}>
                <span className="tl-when">{e.when}</span>
                <span>
                  <b>{e.name}</b>, {e.detail}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="band contact" aria-labelledby="c-h">
          <h2 id="c-h">Get in touch</h2>
          <div className="band-body">
            <p className="lead">
              Email is best: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <ul className="links">
              <li>
                <a href="https://linkedin.com/in/tom-j-allen" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </li>
              <li>
                <a href="https://github.com/TomJAllen" target="_blank" rel="noopener noreferrer">GitHub</a>
              </li>
              <li>
                <a href="/">The story</a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} Tom J Allen</p>
        <p>Sydney, Australia</p>
      </footer>
    </>
  );
}
