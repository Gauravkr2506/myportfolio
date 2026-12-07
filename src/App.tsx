import { CopyButton } from "./components/CopyButton";
import { ThemeToggle } from "./components/ThemeToggle";
import { TypingDeck } from "./components/TypingDeck";
import {
  androidApps,
  certificates,
  education,
  earlierProjects,
  jobs,
  moreSites,
  npmPackage,
  profile,
  projects,
  skills,
} from "./content";

const asset = (path: string) => import.meta.env.BASE_URL + path;

export function App() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>

      <div className="hero">
        <header className="wrap top">
          <a className="brand" href={asset("")}>
            <img src={asset("gaurav.webp")} alt="" width="44" height="44" />
            {profile.name}
          </a>
          <nav aria-label="Main">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </header>

        <div className="wrap hero-grid">
          <div>
            <h1>I build web apps that keep up with you.</h1>
            <p className="lead">
              I'm Gaurav, a senior frontend engineer with nine years in React,
              Next.js and React Native. At BlueStacks I worked on now.gg, which
              streams games to the browser, where every bit of delay shows.
            </p>
            <p className="actions">
              <a className="button" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <a className="button quiet" href={asset(profile.resume)}>
                Resume
              </a>
              <a className="button quiet" href={profile.linkedin}>
                LinkedIn
              </a>
              <a className="button quiet" href={profile.github}>
                GitHub
              </a>
            </p>
          </div>
          <TypingDeck />
        </div>
      </div>

      <main className="wrap">
        <section id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <p className="intro">
            Products I built and shipped on my own, with help from AI coding
            tools.
          </p>

          {projects.map((p, i) => (
            <article className="project" key={p.name}>
              {/* The title links to the same place, so hide this one from assistive tech. */}
              <a href={p.url} className="shot" tabIndex={-1} aria-hidden="true">
                <img
                  src={asset(p.image)}
                  alt=""
                  width="1120"
                  height="700"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </a>
              <div>
                <h3>
                  <a href={p.url}>{p.name}</a>
                </h3>
                <p className="tagline">{p.tagline}</p>
                <p>{p.description}</p>
                <p className="stack">{p.stack.join(", ")}</p>
              </div>
            </article>
          ))}

          <h3 className="sub">More websites</h3>
          <dl className="sites">
            {moreSites.map((s) => (
              <div key={s.name}>
                <dt>
                  <a href={s.url}>{s.name}</a>
                </dt>
                <dd>{s.description}</dd>
              </div>
            ))}
          </dl>

          <h3 className="sub">Android apps on Google Play</h3>
          <ul className="apps">
            {androidApps.map((a) => (
              <li key={a.name}>
                <img
                  src={asset(a.icon)}
                  alt=""
                  width="64"
                  height="64"
                  loading="lazy"
                />
                <div>
                  <a href={a.url}>{a.name}</a>
                  <p>{a.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="sub">npm package</h3>
          <div className="npm">
            <p>
              <a href={npmPackage.url}>{npmPackage.name}</a>
              <br />
              {npmPackage.description}
            </p>
            <div className="install">
              <code>{npmPackage.install}</code>
              <CopyButton text={npmPackage.install} />
            </div>
          </div>

          <h3 className="sub">Earlier projects</h3>
          <ul className="list">
            {earlierProjects.map((p) => (
              <li key={p.name}>
                <a href={p.url}>{p.name}</a>
                <p>{p.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          {jobs.map((job) => (
            <article className="job" key={job.company}>
              <p className="when">
                {job.dates}
                <br />
                {job.place}
              </p>
              <div>
                <h3>{job.company}</h3>
                <p className="tagline">{job.role}</p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="stack">{job.stack}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          {skills.map((s) => (
            <div className="skill" key={s.group}>
              <h3>{s.group}</h3>
              <ul className="caps">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="education" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <article className="job">
            <p className="when">{education.dates}</p>
            <div>
              <h3>{education.degree}</h3>
              <p className="tagline">{education.school}</p>
            </div>
          </article>
        </section>

        <section id="certifications" aria-labelledby="certifications-title">
          <h2 id="certifications-title">Certifications</h2>
          <ul className="list">
            {certificates.map((c) => (
              <li key={c.name}>
                {c.url ? <a href={c.url}>{c.name}</a> : <b>{c.name}</b>}
                <p>{c.by}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="contact"
          className="contact"
          aria-labelledby="contact-title"
        >
          <img
            src={asset("gaurav.webp")}
            alt="Gaurav Singh"
            width="200"
            height="200"
            loading="lazy"
          />
          <div>
            <h2 id="contact-title">Let's talk</h2>
            <p>
              I'm open to senior frontend and full-stack roles. Email or call
              me.
            </p>
            <p className="actions">
              <a className="button" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a
                className="button quiet"
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
              >
                {profile.phone}
              </a>
              <a className="button quiet" href={profile.linkedin}>
                LinkedIn
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <p>
          Built with React and TypeScript.{" "}
          <a href={profile.source}>Source on GitHub</a>
        </p>
      </footer>
    </>
  );
}
