import { useState, useEffect } from "react";
import { cases } from "./cases";
import { RESUME_LINK } from "./utils";

const button = "inline-block cursor-pointer text-sm rounded-full px-4 py-2 border border-primary/25 hover:border-primary aria-pressed:bg-primary aria-pressed:text-bg";
const heading = "font-syne font-bold text-xl mb-3";
const copy = "text-muted-text leading-7 text-[0.97rem]";

export default function CaseStudy({ study }) {
  const [step,setStep] = useState(0);
  const index = cases.indexOf(study);
  const next = cases[(index + 1) % cases.length];
  const { title, role, stack, steps, image, slug, link } = study;
  const recruiter = new URLSearchParams(location.search).get("view") === "recruiter";
  useEffect(() => {
    document.title = title + " · Abhi Trivedi";
  }, [title]);
  return (
    <main className="case-page mx-auto max-w-5xl px-5 sm:px-10 py-7 text-primary">
      <nav className="flex flex-wrap gap-4 justify-between text-sm border-b border-primary/15 pb-6">
        <a href={recruiter ? "?view=recruiter#projects" : "?view=portfolio#projects"}>← {recruiter ? "Recruiter mode" : "Featured projects"}</a>
        <a href={RESUME_LINK} target="_blank" rel="noreferrer">Résumé ↗</a>
      </nav>
      <header className="py-10 sm:py-14">
        <p className="font-space text-xs uppercase tracking-widest text-muted-text">Case study 0{index+1} / 0{cases.length} · {role}</p>
        <h1 className="font-syne text-4xl sm:text-6xl font-bold tracking-tight my-4">{title}</h1>
        <p className="font-space text-sm text-muted-text">{stack}</p>
        <div className="flex flex-wrap gap-3 mt-6">
          {link && <a href={link} target="_blank" rel="noreferrer" className={button+" bg-primary text-bg"}>{link.includes("github.com") ? "View code" : "Live demo"} ↗</a>}
          {study.repo && <a href={study.repo} target="_blank" rel="noreferrer" className={button}>View code ↗</a>}
          <a className={button} href="#architecture">Explore architecture ↓</a>
        </div>
      </header>
      <div className="grid md:grid-cols-2 gap-7 md:gap-12">
        {["problem","solution"].map(key => <section key={key}><h2 className={heading+" capitalize"}>{key}</h2><p className={copy}>{study[key]}</p></section>)}
      </div>
      <section id="architecture" className="my-10 rounded-2xl bg-input-bg/60 border border-primary/15 p-5 sm:p-7">
        <h2 className={heading}>{study.flowTitle || "System architecture"}</h2>
        <p className="text-sm text-muted-text">Select a stage to trace the data flow.</p>
        <div className="flex flex-col md:flex-row my-6 gap-2">
          {steps.map(([name],i) => <div key={name} className="flex flex-col md:flex-row items-center flex-1 gap-2">
            {i>0 && <span aria-hidden="true" className="rotate-90 md:rotate-0">→</span>}
            <button onClick={() => setStep(i)} aria-pressed={step===i} className={button+" w-full md:h-full rounded-xl! py-4!"}>
              <span className="font-space opacity-70 block text-xs">0{i+1}</span>{name}
            </button>
          </div>)}
        </div>
        <p aria-live="polite" className={copy+" min-h-14"}>{steps[step][1]}</p>
      </section>
      <div className="grid md:grid-cols-2 gap-7 md:gap-12">
        <section><h2 className={heading}>My contribution</h2><p className={copy}>{study.work}</p></section>
        <section><h2 className={heading}>Engineering decision</h2><p className={copy}>{study.decision}</p></section>
      </div>
      {study.contributions && <section className="mt-10">
        <h2 className={heading}>Across the platform</h2>
        <p className={copy}>{study.history}</p>
        <div className="mt-5 divide-y divide-primary/15">
          {Object.entries(study.contributions).map(([name, description]) => (
            <details key={name} className="py-4" open={name === "Roommate matching"}>
              <summary className="cursor-pointer font-semibold">{name}</summary>
              <p className={copy + " mt-3 max-w-3xl"}>{description}</p>
            </details>
          ))}
        </div>
        <h3 className="font-semibold mt-5 mb-2">After the internship</h3>
        <p className={copy}>{study.followUp}</p>
      </section>}
      <section className="my-10 py-7 border-y border-primary/15">
        <h2 className={heading}>Outcome</h2><p className="text-lg leading-8">{study.outcome}</p>
      </section>
      {image && <figure>
        <a href={link} target="_blank" rel="noreferrer"><img className="w-full rounded-2xl filter-none!" src={'/cases/'+slug+'.jpg'} alt={image} width="1280" height="800"/></a>
        <figcaption className="mt-3 text-sm text-muted-text">{image} · <a className="underline" href={link} target="_blank" rel="noreferrer">Open live demo ↗</a></figcaption>
      </figure>}
      <a className="block mt-12 border-t border-primary/15 py-7" href={next.href+(recruiter ? "&view=recruiter" : "")}>
        <span className="text-xs uppercase tracking-widest text-muted-text">Next case study</span>
        <span className="block font-syne font-bold text-2xl mt-2">{next.title} →</span>
      </a>
    </main>
  );
}
