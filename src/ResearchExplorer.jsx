import { useState } from "react";
import { research } from "./profile";

const metrics = {
  recall: ["Recall", "Of the tampered images, how many did the model catch?"],
  precision: ["Precision", "Of the images flagged as tampered, how many were actually tampered?"],
  accuracy: ["Accuracy", "How often did the model classify an image correctly?"],
  f1: ["F1", "The harmonic mean of precision and recall rewards a balance between the two."],
  auc: ["ROC AUC", "How well did the model separate the two classes across classification thresholds?"],
};

const networks = {
  DenseNet201: {
    size: 224, features: "1,920", block: "4 dense blocks",
    description: "Each layer in a dense block receives every earlier layer’s output. Later layers can reuse fine details such as edges while learning larger patterns.",
    nodes: [[18,42],[76,42],[134,42],[192,42]],
    path: "M18 42H192 M18 42V20H134V42 M76 42V64H192V42 M18 42V5H192V42",
  },
  ResNet50: {
    size: 224, features: "2,048", block: "16 residual blocks",
    description: "A shortcut adds the block’s input to the output of its convolution layers. The block learns what to change while preserving the original signal.",
    nodes: [[18,52],[64,52],[105,52],[146,52],[192,52]],
    path: "M18 52H192 M18 52V14H192V52",
  },
  InceptionV3: {
    size: 299, features: "2,048", block: "11 Inception modules",
    description: "Parallel filters and pooling examine the same image region at different scales. The module joins their outputs so the next layer can use both local details and wider context.",
    nodes: [[18,42],[105,9],[105,31],[105,53],[105,75],[192,42]],
    path: "M18 42H52V9H158V42H192 M52 42V75H158V42 M52 31H158 M52 53H158",
  },
};

export default function ResearchExplorer() {
  const [metric, setMetric] = useState("recall");
  const [model, setModel] = useState(research.results[0].model);
  const network = networks[model];
  const score = row => parseFloat(row[metric]);
  const ranked = [...research.results].sort((a,b) => score(b) - score(a));
  const selected = ranked.find(row => row.model === model);
  const leader = ranked[0];
  const gap = (score(leader) - score(selected)).toFixed(2);
  const isAuc = metric === "auc";

  return (
    <div className="rounded-2xl border border-primary/15 bg-bg p-4 sm:p-7">
      <h4 className="font-syne text-xl font-bold">Experimental results</h4>
      <div role="group" aria-label="Comparison metric" className="flex flex-wrap gap-2 my-4">
        {Object.entries(metrics).map(([key,[label]]) => (
          <button key={key} type="button" aria-pressed={metric === key} onClick={() => setMetric(key)}
            className="cursor-pointer border border-primary/20 rounded-full px-4 py-2 text-sm hover:border-primary aria-pressed:bg-primary aria-pressed:text-bg">
            {label}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-text">{metrics[metric][1]}</p>
      <figure className="my-5">
        <figcaption className="flex justify-between text-xs text-muted-text mb-2">
          <span>Select a model to inspect it</span><span>{isAuc ? "0 – 1" : "0 – 100%"}</span>
        </figcaption>
        {research.results.map(row => (
          <button type="button" key={row.model} onClick={() => setModel(row.model)} aria-pressed={model === row.model}
            className="w-full cursor-pointer grid grid-cols-[1fr_auto] sm:grid-cols-[8rem_1fr_5rem] gap-x-3 gap-y-2 items-center text-left text-sm p-3 rounded-lg hover:bg-primary/5 aria-pressed:bg-primary/10 aria-pressed:font-bold">
            {row.model}
            <span aria-hidden="true" className="row-start-2 col-span-2 sm:row-start-1 sm:col-start-2 sm:col-span-1 rounded-full bg-primary/10 h-2 overflow-hidden">
              <span className="block h-full rounded-full bg-primary motion-safe:transition-[width] duration-300"
                style={{width: score(row) * (isAuc ? 100 : 1) + "%", opacity: model === row.model ? 1 : .45}} />
            </span>
            <span className="text-right tabular-nums">{row[metric]}</span>
          </button>
        ))}
      </figure>
      <p aria-live="polite" className="text-sm leading-6">
        {selected === leader
          ? `${model} ranks first for ${metrics[metric][0]} at ${selected[metric]}, followed by ${ranked[1].model} at ${ranked[1][metric]}.`
          : `${model} trails ${leader.model} by ${gap}${isAuc ? "" : " percentage points"} on ${metrics[metric][0]}.`}
      </p>
      <figure className="mt-6 border-t border-primary/15 pt-6">
        <figcaption className="font-syne font-bold text-lg">{model} architecture</figcaption>
        <ol className="flex flex-col md:flex-row items-center gap-2 text-sm text-center my-5">
          <li className="flex-1">{network.size} × {network.size}<br/>Input image</li>
          <li aria-hidden="true" className="rotate-90 md:rotate-0">→</li>
          <li className="bg-primary/5 rounded-xl px-4 py-3">
            <svg aria-hidden="true" viewBox="0 0 210 84" className="w-48 mb-2">
              <path d={network.path} stroke="currentColor" strokeWidth="1.5" opacity=".65" fill="none"/>
              {network.nodes.map(([x,y]) => <circle key={x+'-'+y} cx={x} cy={y} r="6" fill="currentColor"/>)}
            </svg>
            {network.block}
          </li>
          <li aria-hidden="true" className="rotate-90 md:rotate-0">→</li>
          <li className="flex-1">Global average pooling<br/>{network.features} features</li>
          <li aria-hidden="true" className="rotate-90 md:rotate-0">→</li>
          <li className="flex-1">Authentic or tampered</li>
        </ol>
        <p className="text-sm leading-6 text-muted-text">{network.description}</p>
      </figure>
      <p className="mt-4 text-xs text-muted-text">Simplified diagrams from Section 3. Scores as reported in Table 3.</p>
    </div>
  );
}
