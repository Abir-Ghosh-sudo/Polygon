"use client";

import { useState } from "react";
import { ArrowUpRight, Braces, GitCompareArrows, ShieldCheck, Sparkles, Terminal } from "lucide-react";

const testimonials = [
  { initials:"IR", name:"Universal IR", role:"ARCHITECTURE PRINCIPLE", quote:"A shared representation makes cross-language tooling easier to reason about." },
  { initials:"QA", name:"Evidence-first QA", role:"VERIFICATION PRINCIPLE", quote:"Verification belongs in the translation loop, not as an afterthought." },
  { initials:"OSS", name:"Open engineering", role:"PROJECT PRINCIPLE", quote:"Local-first architecture is the right foundation for developer infrastructure." },
  { initials:"MCP", name:"Optional integrations", role:"EXTENSIBILITY PRINCIPLE", quote:"Clear compatibility boundaries are more useful than magic conversion claims." },
  { initials:"CLI", name:"Local-first tooling", role:"PRODUCT PRINCIPLE", quote:"A modular pipeline gives each language room for its own semantics." },
];

const cards = [
  { n:"01", tag:"SEMANTIC FOUNDATION", title:"Preserve meaning,\\nnot just syntax.", body:"A versioned Universal IR gives every language a shared semantic contract.", icon:Braces, metric:"06 / FRONTENDS" },
  { n:"02", tag:"PROOF-DRIVEN OUTPUT", title:"Generated code\\nmust earn trust.", body:"Compile, execute in isolation, compare behavior, and report what was actually verified.", icon:ShieldCheck, metric:"VERIFY / EVERY ROUTE" },
  { n:"03", tag:"OPEN INTEGRATION", title:"Bring the tools\\nyou already use.", body:"Optional MCP and CLI adapters connect external agents without making AI a core dependency.", icon:GitCompareArrows, metric:"MCP / OPTIONAL" },
];

export function ExperienceSections() {
  const [active,setActive]=useState(0);
  const first=[...testimonials,...testimonials];
  return (
    <>
      <section className="stack-section section-wrap" aria-labelledby="stack-title">
        <div className="stack-intro">
          <div><div className="eyebrow"><span className="eyebrow-line"/> THE POLYGON DIFFERENCE</div><h2 id="stack-title">A deeper layer<br/><span className="hero-muted">for every language.</span></h2></div>
          <p>Scroll through the principles behind the engine. Each layer builds on the one before it—like the translation pipeline itself.</p>
        </div>
        <div className="stack-stage">
          {cards.map((card,index)=>{const Icon=card.icon;return <article className={`stack-card stack-card-${index+1} ${active===index?"is-active":""}`} key={card.n} onMouseEnter={()=>setActive(index)}>
            <div className="stack-card-meta"><span>POLYGON / PRINCIPLE {card.n}</span><span>{card.tag}</span></div>
            <div className="stack-card-content"><div><span className="stack-icon"><Icon size={22}/></span><h3>{card.title.split("\\n").map((line,i)=><span key={i}>{line}</span>)}</h3><p>{card.body}</p><span className="stack-metric">{card.metric}</span></div><div className="stack-art" aria-hidden="true"><div className="stack-art-ring ring-a"/><div className="stack-art-ring ring-b"/><div className="stack-art-core"><Icon size={40}/></div><span className="stack-art-label">0{index+1} / 03</span></div></div>
          </article>})}
        </div>
      </section>
      <section className="signal-section">
        <div className="section-wrap signal-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> BUILT FOR BUILDERS</div><h2>One engine.<br/><span className="hero-muted">Many ecosystems.</span></h2></div><p>POLYGON is being built as open infrastructure. The architecture is designed to be inspectable, extensible, and honest about its limits.</p></div>
        <div className="testimonial-rails" aria-label="Engineering principles">
          {[{items:first,direction:"left"},{items:[...first].reverse(),direction:"right"}].map((row)=><div className={`testimonial-rail rail-${row.direction}`} key={row.direction}><div className="testimonial-track">{row.items.map((item,i)=><article className="quote-card" key={`${item.initials}-${i}`}><span className="quote-avatar">{item.initials}</span><div><p>“{item.quote}”</p><strong>{item.name}</strong><small>{item.role}</small></div></article>)}</div></div>)}
        </div>
        <div className="section-wrap signal-foot"><span><Sparkles size={14}/> DESIGN PRINCIPLES</span><a href="https://github.com/Abir-Ghosh-sudo/Polygon" target="_blank" rel="noreferrer">Explore the repository <ArrowUpRight size={14}/></a><span><Terminal size={13}/> LOCAL-FIRST TOOLING</span></div>
      </section>
    </>
  );
}
