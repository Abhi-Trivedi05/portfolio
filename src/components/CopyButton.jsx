import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyButton({ getText, label }) {
  const [state, setState] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(getText());
      setState("Copied");
    } catch { setState("Select text to copy"); }
    setTimeout(() => setState(""), 1800);
  }
  return <button onClick={copy} aria-label={label} title={label}>
    {state === "Copied" ? <Check size={14}/> : <Copy size={14}/>}{state}
  </button>;
}
