import { ArrowUpRight, Github, FileText } from "lucide-react";
import StickyTitle from "./components/StickyTitle";
import { research } from "./profile";

import ResearchExplorer from "./ResearchExplorer";

export default function Research() {
  return (
    <section id="research" className="py-24 px-5 text-primary">
      <StickyTitle className="font-bebas text-muted-text uppercase tracking-tighter text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none">
        Research
      </StickyTitle>
      <article className="mx-auto mt-16 max-w-5xl font-inter">
        <p className="font-space text-xs tracking-wider uppercase text-muted-text">{research.venue} · 17 Dec 2025</p>
        <h3 className="my-5 max-w-4xl font-syne font-bold text-[clamp(1.55rem,3.3vw,2.8rem)] leading-[1.16] tracking-tight text-balance">{research.title}</h3>
        <p className="text-sm text-muted-text leading-7">
          {research.authors.map((name, i) => <span key={name}>{i > 0 && " · "}{name === "Abhi Trivedi" ? <strong className="text-primary">{name}</strong> : name}</span>)}
        </p>
        <div className="flex flex-wrap gap-4 my-7 text-sm font-space">
          <a href={research.paper} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-primary text-bg rounded-full px-5 py-3 hover:opacity-85"><FileText size={16}/>Read paper (PDF)<ArrowUpRight size={15}/></a>
          <a href={research.repo} target="_blank" rel="noreferrer" data-hover-text="Research repository" className="flex items-center gap-2 border border-primary/20 rounded-full px-5 py-3 hover:bg-primary/10"><Github size={16}/>View code</a>
        </div>
        <div className="grid md:grid-cols-2 gap-7 md:gap-12 border-t border-primary/15 py-8">
          {["abstract","methodology"].map(key => <div key={key}>
            <h4 className="font-syne text-xl font-bold mb-3 capitalize">{key}</h4>
            <p className="text-sm text-muted-text leading-7">{research[key]}</p>
          </div>)}
        </div>
        <ResearchExplorer />
        <h4 className="mt-9 mb-3 font-syne text-xl font-bold">All metrics</h4>
        <p className="text-sm leading-7 text-muted-text">DenseNet201 led ResNet50 by just 0.02 percentage points in accuracy. The gap in recall was <strong className="text-primary">9.22 percentage points</strong>.</p>
        <div className="overflow-x-auto mt-4 rounded-xl border border-primary/10" tabIndex={0} role="region" aria-label="Model comparison">
          <table className="w-full text-right font-space text-sm tabular-nums whitespace-nowrap">
            <thead className="text-muted-text"><tr>{["Model","Accuracy","Precision","Recall","F1","ROC AUC"].map(label => <th key={label} scope="col" className="first:text-left px-4 py-3 font-normal">{label}</th>)}</tr></thead>
            <tbody>{research.results.map(({model,accuracy,precision,recall,f1,auc}) =>
              <tr key={model} className="border-t border-primary/10 first:bg-primary/10">
                <th scope="row" className="text-left px-4 py-4">{model}</th>
                {[accuracy,precision,recall,f1,auc].map((value,i) => <td key={i} className="px-4 py-4">{value}</td>)}
              </tr>)}</tbody>
          </table>
        </div>
        <p className="text-xs text-muted-text mt-3">Reported in Table 3 of the manuscript. On smaller screens, swipe across the table for all metrics.</p>
      </article>
    </section>
  );
}
