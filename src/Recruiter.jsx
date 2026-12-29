import { cases } from "./cases";
import { journey, schooling, projects, research } from "./profile";
import { RESUME_LINK } from "./utils";
import "./recruiter.css";

export default function Recruiter() {
  const education = journey.at(-1);
  const best = research.results[0];
  return (
    <div className="recruiter">
      <nav aria-label="Recruiter navigation">
        <a href="?view=portfolio">← Full portfolio</a>
        <a className="resume-link" href={RESUME_LINK} target="_blank" rel="noreferrer">View résumé ↗</a>
      </nav>
      <main id="main-content">
        <header>
          <span className="availability">Open for work</span>
          <h1>Abhi Trivedi</h1>
          <p>Software engineer focused on backend systems and computer vision.</p>
          <div className="links">
            <a href="mailto:abhitrivedi2005@gmail.com">abhitrivedi2005@gmail.com</a>
            <a href="https://github.com/Abhi-Trivedi05">GitHub</a>
            <a href="https://www.linkedin.com/in/abhi-trivedii05/">LinkedIn</a>
          </div>
        </header>
        <section>
          <h2>Experience</h2>
          <div>
            {journey.slice(0,-1).map(([dates, role, org, description]) => (
              <article key={role}>
                <h3>{role}</h3>
                <small>{org} · {dates}</small>
                <p>{description}</p>
                {org === "Room as Home" && <a href={cases[0].href + "&view=recruiter"}>Case study →</a>}
              </article>
            ))}
          </div>
        </section>
        <section>
          <h2 id="projects">Selected projects</h2>
          <div>
            {projects.filter(([role]) => role !== "SDE Internship").map(([,name, stack, summary, url]) => (
              <article key={name}>
                <h3>{url ? <a href={url} target="_blank" rel="noreferrer">{name} ↗</a> : name}</h3>
                <small>{stack}</small>
                <p>{summary}</p>
                <a href={cases.find(item => item.title === name).href + "&view=recruiter"}>Case study →</a>
              </article>
            ))}
          </div>
        </section>
        <section>
          <h2>Research</h2>
          <article>
            <h3>{research.title}</h3>
            <small>{research.venue}</small>
            <p>We compared three neural networks for image splicing detection on 7,000 CASIA 2.0 images. {best.model} achieved {best.accuracy} accuracy and an F1 score of {best.f1}.</p>
            <div className="links"><a href={research.paper}>Read paper ↗</a><a href={research.repo}>Research code ↗</a></div>
          </article>
        </section>
        <section>
          <h2>Education</h2>
          <div>
            <article><h3>{education[1]}</h3><small>{education[2]} · {education[0]}</small></article>
            <article><h3>{schooling.school}</h3><small>{schooling.results}</small></article>
          </div>
        </section>
      </main>
    </div>
  );
}
