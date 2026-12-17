import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronRight,
  Code2,
  Command,
  Cpu,
  GitBranch,
  GitCompareArrows,
  Layers3,
  LockKeyhole,
  Network,
  ShieldCheck,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { TranslationDemo } from "@/components/translation-demo";
import { LightRays } from "@/components/light-rays";
import { ExperienceSections } from "@/components/experience-sections";

const languages = [
  { name: "Python", ext: ".py", color: "python" },
  { name: "C++", ext: ".cpp", color: "cpp" },
  { name: "Rust", ext: ".rs", color: "rust" },
  { name: "Java", ext: ".java", color: "java" },
  { name: "JavaScript", ext: ".js", color: "javascript" },
  { name: "Go", ext: ".go", color: "go" },
];

const capabilities = [
  { icon: Layers3, number: "01", title: "One universal IR", body: "Six language frontends. Six backends. One shared semantic representation instead of a maze of pairwise converters." },
  { icon: ShieldCheck, number: "02", title: "Verification is built in", body: "Compile, execute in isolation, compare behavior, and keep the evidence. Generated code is never trusted on sight." },
  { icon: Network, number: "03", title: "AI is optional", body: "Bring your own agent through MCP, CLI, or provider adapters. The core translation pipeline does not depend on AI." },
  { icon: LockKeyhole, number: "04", title: "Your machine. Your code.", body: "Local-first by design. No mandatory cloud, no required API key, and no source code sent away by default." },
];

const steps = [
  { icon: Code2, title: "Parse", detail: "Understand source syntax, symbols, and types." },
  { icon: Braces, title: "Represent", detail: "Lower semantics into the versioned Universal IR." },
  { icon: GitBranch, title: "Transform", detail: "Apply target-aware compatibility passes." },
  { icon: ShieldCheck, title: "Verify", detail: "Compile, run, compare, and report evidence." },
];

export default function Home() {
  return (
    <main>
      <div className="announcement"><span className="announcement-pulse" /> THE FOUNDATION FOR LANGUAGE-AGNOSTIC SOFTWARE <ArrowUpRight size={12} /></div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="POLYGON home"><span className="brand-symbol"><span /><span /><span /></span><span>POLYGON</span><small>v1.0</small></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#platform">Platform</a><a href="#how-it-works">How it works</a><a href="#languages">Languages</a><a href="#docs">Docs</a>
        </nav>
        <div className="header-actions"><a className="github-link" href="https://github.com/Abir-Ghosh-sudo/Polygon" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a><a className="header-cta" href="#playground">Explore preview <ArrowRight size={14} /></a></div>
      </header>

      <section className="hero section-wrap">\n        <LightRays raysOrigin="top-center" raysColor="#8b5cf6" raysSpeed={0.55} lightSpread={1.2} rayLength={1.7} followMouse mouseInfluence={0.12} noiseAmount={0.018} distortion={0.025} />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> UNIVERSAL CODE TRANSLATION & VERIFICATION</div>
          <h1>Code has no<br /> <span className="hero-muted">language barrier.</span></h1>
          <p className="hero-description">Move between programming languages without losing the meaning. POLYGON turns source code into a shared semantic model, then verifies what comes out.</p>
          <div className="hero-actions"><a className="primary-button" href="#playground">Explore the workflow <ArrowRight size={16} /></a><a className="secondary-button" href="https://github.com/Abir-Ghosh-sudo/Polygon" target="_blank" rel="noreferrer"><GitBranch size={15} /> View repository</a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>P</span><span>C</span><span>R</span><span>G</span></div><span>6 languages</span><i /> <span>30 directed routes</span><i /> <span>Local-first core</span></div>
        </div>
        <div className="hero-visual" aria-label="Universal code translation diagram">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="orbit-label orbit-label-top">SOURCE LANGUAGES</div><div className="orbit-label orbit-label-bottom">TARGET LANGUAGES</div>
          <div className="language-node node-python"><b>Py</b><span>PYTHON</span></div>
          <div className="language-node node-cpp"><b>C+</b><span>C++</span></div>
          <div className="language-node node-rust"><b>Ru</b><span>RUST</span></div>
          <div className="language-node node-java"><b>Ja</b><span>JAVA</span></div>
          <div className="language-node node-js"><b>JS</b><span>JAVASCRIPT</span></div>
          <div className="language-node node-go"><b>Go</b><span>GO</span></div>
          <div className="core-orb"><div className="core-glyph"><span /><span /><span /><span /></div><strong>POLYGON</strong><small>UNIVERSAL IR</small><div className="core-ring" /></div>
          <div className="orbit-caption"><span className="caption-dot" /> ONE REPRESENTATION. EVERY DIRECTION.</div>
        </div>
        <div className="hero-index"><span>01 / 04</span><span>ENGINEERED FOR SEMANTIC PRESERVATION</span><ArrowDown size={14} /></div>
      </section>

      <section className="metrics-strip"><div><strong>06</strong><span>LANGUAGES IN SCOPE</span></div><div><strong>30</strong><span>DIRECTED ROUTES</span></div><div><strong>01</strong><span>SHARED UNIVERSAL IR</span></div><div><strong>0</strong><span>MANDATORY AI DEPENDENCIES</span></div></section>

      <section className="section-wrap platform-section" id="platform">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE PLATFORM</div><h2>Translation is only<br /><span className="hero-muted">half the problem.</span></h2></div><p>Most converters stop when code is generated. POLYGON keeps going—checking whether the result builds, runs, and behaves as expected.</p></div>
        <div className="capability-grid">{capabilities.map((item) => { const Icon = item.icon; return <article className="capability-card" key={item.number}><div className="card-top"><span>{item.number} / CAPABILITY</span><Icon size={19} /></div><h3>{item.title}</h3><p>{item.body}</p><div className="card-line" /></article>; })}</div>
      </section>

      <ExperienceSections />\n\n      <section className="workflow-section" id="how-it-works">
        <div className="section-wrap">
          <div className="section-heading workflow-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> UNDER THE HOOD</div><h2>Four stages.<br /><span className="hero-muted">One coherent pipeline.</span></h2></div><p>A modular engine connects language-specific compiler frontends and backends through a versioned, language-agnostic representation.</p></div>
          <div className="pipeline">{steps.map((step, index) => { const Icon = step.icon; return <article className="pipeline-step" key={step.title}><div className="pipeline-top"><span>0{index + 1}</span><Icon size={20} /></div><h3>{step.title}</h3><p>{step.detail}</p>{index < steps.length - 1 && <ChevronRight className="pipeline-arrow" size={18} />}</article>; })}</div>
          <div className="pipeline-note"><Workflow size={16} /><span>Shared IR architecture</span><span className="note-separator">/</span><span>Independent frontends & backends</span><span className="note-separator">/</span><span>Evidence-first verification</span></div>
        </div>
      </section>

      <section className="section-wrap languages-section" id="languages">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> LANGUAGE MATRIX</div><h2>Six languages.<br /><span className="hero-muted">Thirty directions.</span></h2></div><p>Every language gets its own frontend and backend. The route matrix is a release target; feature-level support will be published transparently.</p></div>
        <div className="language-grid">{languages.map((language) => <div className="language-card" key={language.name}><span className={`language-icon ${language.color}`}>{language.name === "Python" ? "Py" : language.name === "C++" ? "C+" : language.name === "Rust" ? "Ru" : language.name === "Java" ? "Ja" : language.name === "JavaScript" ? "JS" : "Go"}</span><div><strong>{language.name}</strong><small>{language.ext}</small></div><Check size={15} /></div>)}</div>
        <div className="route-note"><GitCompareArrows size={17} /><div><strong>30 directed cross-language routes</strong><span>Each source can target five other languages. Same-language conversion is outside this matrix.</span></div><span className="route-count">6 × 5</span></div>
      </section>

      <section className="demo-section">
        <div className="section-wrap">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE WORKSPACE</div><h2>See the shape<br /><span className="hero-muted">of translation.</span></h2></div><p>A preview of the POLYGON workspace experience. The live engine will be connected through the local API when the core runtime is ready.</p></div>
          <TranslationDemo />
          <div className="demo-disclaimer"><span className="disclaimer-mark">i</span> This is an interface preview with illustrative sample snippets—not a live translation service yet.</div>
        </div>
      </section>

      <section className="section-wrap principles-section">
        <div className="principles-copy"><div className="eyebrow"><span className="eyebrow-line" /> BUILT ON PRINCIPLES</div><h2>Your code stays<br /><span className="hero-muted">yours.</span></h2><p>POLYGON is local-first at its core. No mandatory cloud. No required model. No API key needed to run the translation and verification foundation.</p><a className="text-link" href="#docs">Explore the architecture <ArrowRight size={14} /></a></div>
        <div className="principle-list"><div><Terminal size={19} /><span><strong>Terminal first</strong><small>A focused CLI is the primary interface.</small></span><Check size={15} /></div><div><Cpu size={19} /><span><strong>Runs locally</strong><small>Your machine executes the core pipeline.</small></span><Check size={15} /></div><div><Zap size={19} /><span><strong>AI when you want it</strong><small>Optional BYOAI through MCP, CLI, or providers.</small></span><Check size={15} /></div><div><ShieldCheck size={19} /><span><strong>Proof over promises</strong><small>Compilation and tests back every verification claim.</small></span><Check size={15} /></div></div>
      </section>

      <section className="docs-cta" id="docs"><div className="section-wrap docs-cta-inner"><div><div className="eyebrow"><span className="eyebrow-line" /> OPEN ENGINEERING</div><h2>Built in the open.<br /><span className="hero-muted">Designed to go further.</span></h2><p>Explore the architecture, Universal IR design, language support matrix, security model, and roadmap.</p></div><a className="primary-button" href="https://github.com/Abir-Ghosh-sudo/Polygon/tree/main/docs" target="_blank" rel="noreferrer">Read the documentation <ArrowUpRight size={16} /></a></div></section>

      <footer className="site-footer"><div className="footer-brand"><a className="brand" href="#"><span className="brand-symbol"><span /><span /><span /></span><span>POLYGON</span></a><p>Any Language. Any Direction.</p></div><div className="footer-links"><a href="#platform">Platform</a><a href="#languages">Languages</a><a href="#playground">Workspace</a><a href="https://github.com/Abir-Ghosh-sudo/Polygon" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} POLYGON. Open engineering, honest verification.</span><span>LOCAL-FIRST BY DESIGN <Command size={12} /></span></div></footer>
    </main>
  );
}
