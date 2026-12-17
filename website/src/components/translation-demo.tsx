"use client";

import { useMemo, useState } from "react";
import { ArrowDownUp, ArrowRight, Check, ChevronDown, Copy, Play, Sparkles } from "lucide-react";

const languages = ["Python", "C++", "Rust", "Java", "JavaScript", "Go"] as const;
type Language = (typeof languages)[number];

const samples: Record<Language, string> = {
  Python: "def fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n - 1) + fibonacci(n - 2)\n\nprint(fibonacci(8))",
  "C++": "#include <iostream>\n\nint fibonacci(int n) {\n    if (n <= 1) return n;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nint main() {\n    std::cout << fibonacci(8);\n}",
  Rust: "fn fibonacci(n: u32) -> u32 {\n    if n <= 1 { return n; }\n    fibonacci(n - 1) + fibonacci(n - 2)\n}\n\nfn main() {\n    println!(\"{}\", fibonacci(8));\n}",
  Java: "class Main {\n    static int fibonacci(int n) {\n        if (n <= 1) return n;\n        return fibonacci(n - 1) + fibonacci(n - 2);\n    }\n    public static void main(String[] args) {\n        System.out.println(fibonacci(8));\n    }\n}",
  JavaScript: "function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nconsole.log(fibonacci(8));",
  Go: "package main\nimport \"fmt\"\n\nfunc fibonacci(n int) int {\n    if n <= 1 { return n }\n    return fibonacci(n-1) + fibonacci(n-2)\n}\n\nfunc main() { fmt.Println(fibonacci(8)) }",
};

export function TranslationDemo() {
  const [source, setSource] = useState<Language>("Python");
  const [target, setTarget] = useState<Language>("Rust");
  const [copied, setCopied] = useState(false);
  const output = useMemo(() => samples[target], [target]);

  return (
    <section className="demo-shell" id="playground" aria-label="Translation interface preview">
      <div className="demo-topbar">
        <div className="window-dots"><i /><i /><i /></div>
        <span className="demo-file"><span className="file-mark">◈</span> playground.polygon</span>
        <span className="demo-status"><span /> LOCAL PREVIEW</span>
      </div>
      <div className="demo-toolbar">
        <div className="language-picker">
          <label htmlFor="source-language">SOURCE</label>
          <div className="select-wrap">
            <select id="source-language" value={source} onChange={(event) => setSource(event.target.value as Language)}>
              {languages.map((language) => <option key={language}>{language}</option>)}
            </select>
            <ChevronDown size={14} />
          </div>
        </div>
        <button className="swap-button" type="button" aria-label="Swap source and target" onClick={() => { setSource(target); setTarget(source); }}>
          <ArrowDownUp size={16} />
        </button>
        <div className="language-picker">
          <label htmlFor="target-language">TARGET</label>
          <div className="select-wrap">
            <select id="target-language" value={target} onChange={(event) => setTarget(event.target.value as Language)}>
              {languages.filter((language) => language !== source).map((language) => <option key={language}>{language}</option>)}
            </select>
            <ChevronDown size={14} />
          </div>
        </div>
        <span className="demo-spacer" />
        <span className="ir-chip"><Sparkles size={12} /> VIA UNIVERSAL IR</span>
      </div>
      <div className="editor-grid">
        <div className="editor-pane">
          <div className="editor-heading"><span className="pane-dot source-dot" /> {source.toLowerCase().replace("++", "pp")}.src <span>INPUT</span></div>
          <pre className="code-area"><code>{samples[source]}</code></pre>
        </div>
        <div className="editor-pane output-pane">
          <div className="editor-heading"><span className="pane-dot target-dot" /> output.{target === "C++" ? "cpp" : target === "JavaScript" ? "js" : target.toLowerCase()} <span>PREVIEW</span></div>
          <pre className="code-area"><code>{output}</code></pre>
          <button className="copy-button" type="button" onClick={() => { void navigator.clipboard?.writeText(output); setCopied(true); window.setTimeout(() => setCopied(false), 1600); }}>
            {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? "COPIED" : "COPY"}
          </button>
        </div>
      </div>
      <div className="demo-footer">
        <div className="demo-footer-left"><span className="success-pip" /> Sample preview <span className="footer-divider" /> Output is illustrative, not a live translation</div>
        <a href="#how-it-works" className="text-link">How it works <ArrowRight size={13} /></a>
      </div>
    </section>
  );
}
