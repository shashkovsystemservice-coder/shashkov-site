"use client";

import { useState } from "react";
import Image from "next/image";
import "./StartupNext.css";
import "./StartupEnglish.css";

const mapExamples = [
  {
    id: "customer",
    question: "Who is the right customer for this business?",
    chain: ["Market", "Segments", "ICP", "Buying situation", "Customer needs", "Value proposition"],
    title: "Move from a broad audience to a specific buying situation.",
    text: "The system should connect market structure, segment attractiveness, the ideal customer profile and the job the customer is trying to accomplish. A customer definition is not treated as an isolated label: it affects positioning, offer design, channels and sales priorities.",
  },
  {
    id: "value",
    question: "Why should customers choose this company?",
    chain: ["Customer needs", "Alternatives", "Value proposition", "Positioning", "Evidence", "Offer"],
    title: "A claimed difference is not automatically a competitive advantage.",
    text: "The company’s promise must be compared with customer priorities and available alternatives. The system connects the value proposition with evidence that supports it and with the company’s actual ability to deliver what it promises.",
  },
  {
    id: "growth",
    question: "What is limiting growth?",
    chain: ["Business objective", "Market evidence", "Customer journey", "Sales process", "Capabilities", "Key constraint"],
    title: "Do not prescribe a marketing tool before understanding the constraint.",
    text: "Slow sales may be related to market choice, customer fit, product value, pricing, trust, distribution or execution. The system helps identify what needs to be investigated before committing resources to a solution.",
  },
] as const;

const managementTools = [
  {
    name: "Strategy",
    question: "Where should the company compete, and how?",
    detail: "Assess the business situation, markets, customers, value, positioning and strategic alternatives before choosing priorities.",
    result: "A reasoned strategic direction, priorities and initiatives.",
    stage: "Documented methodology and spreadsheet-based instrument; software implementation and integration are pending.",
  },
  {
    name: "Annual plan",
    question: "What must happen during the year?",
    detail: "Translate strategic choices into objectives, initiatives, activities, responsibilities, timing, resources and measurable outcomes.",
    result: "An annual programme connected to strategic priorities.",
    stage: "Documented methodology and spreadsheet-based instrument; software implementation and integration are pending.",
  },
  {
    name: "Budget",
    question: "What resources will the plan require?",
    detail: "Connect planned activities with quantities, costs, internal capacity, external spending and financial constraints.",
    result: "A resource plan and budget linked to activities.",
    stage: "Spreadsheet-based budget instrument; selected calculations tested. Integrated software implementation is pending.",
  },
  {
    name: "Management & control",
    question: "What is working, and what should change?",
    detail: "Compare objectives with actual results, examine deviations, review assumptions and identify when plans or strategic decisions need reconsideration.",
    result: "A management cycle for monitoring, learning and corrective decisions.",
    stage: "Methodology and digital module are being designed.",
  },
] as const;

export default function StartupEnglish() {
  const [mapChoice, setMapChoice] = useState(0);
  const [managementChoice, setManagementChoice] = useState(0);
  const selectedMap = mapExamples[mapChoice];
  const selectedTool = managementTools[managementChoice];

  return (
    <main className="sn sn-en" id="top">
      <nav className="product-nav">
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="Marketing Studio home">
            <span className="wordmark">
              <strong>MARKETING STUDIO</strong>
              <em>MAP · RESEARCH · STRATEGY · MANAGEMENT</em>
            </span>
          </a>
          <div className="nav-end">
            <div className="links">
              <a href="https://marketing-studio-product-demo.vercel.app/" target="_blank" rel="noopener noreferrer">Interactive demo ↗︎</a>
              <a href="#innovation">Innovation</a>
              <a href="#architecture">Product</a>
              <a href="#map">Marketing Map</a>
              <a href="#management">Management</a>
              <a href="#progress">Progress</a>
              <a href="#stage">Development stage</a>
              <a href="#pilot">Pilot</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="en-demo-banner" aria-label="Interactive product demonstration" style={{background:"#103c36",color:"#ffffff",padding:"clamp(24px, 4vw, 48px) 0",borderBottom:"4px solid #50cbb0"}}>
        <div className="wrap" style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"24px"}}>
          <div style={{flex:"1 1 380px",minWidth:0}}>
            <p style={{color:"#a6efdc",fontSize:"0.8rem",fontWeight:700,letterSpacing:"0.12em",margin:"0 0 10px"}}>MARKETING STUDIO · EXPLORE THE PRODUCT</p>
            <h2 style={{color:"#ffffff",fontSize:"clamp(1.8rem, 4vw, 3rem)",lineHeight:1.12,margin:"0 0 12px",fontWeight:750}}>Try the interactive product demo.</h2>
            <p style={{color:"#e3f2ef",fontSize:"1.05rem",lineHeight:1.5,margin:"0 0 8px"}}>Explore a sample company workspace, research, strategy, planning, budgeting and performance control.</p>
            <p style={{color:"#bde0d8",fontSize:"0.85rem",margin:0}}>English · No login required · Illustrative data and prepared research; live AI execution is not yet integrated.</p>
            <p style={{margin:"12px 0 0",lineHeight:1.45,fontSize:"0.95rem"}}><a href="#research-collaboration" style={{color:"#d2fae9",fontWeight:700,textDecoration:"underline",textUnderlineOffset:3}}>Open to independent expert assessment →</a></p>
          </div>
          <a href="https://marketing-studio-product-demo.vercel.app/" target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"12px",flex:"1 1 250px",maxWidth:"420px",boxSizing:"border-box",background:"#d2fae9",color:"#103c36",textDecoration:"none",fontSize:"clamp(1.15rem, 2.2vw, 1.5rem)",fontWeight:800,textAlign:"center",padding:"24px 28px",borderRadius:"8px",lineHeight:1.25}}>LAUNCH INTERACTIVE DEMO <span aria-hidden="true">↗︎</span></a>
        </div>
      </section>

      <header className="startup-hero en-hero" id="intro">
        <div className="wrap">
          <a className="founder-intro" href="#founder" aria-label="About the founder Vladimir Shashkov">
            <Image src="/about-photo.webp" alt="Vladimir Shashkov" width={80} height={80} />
            <span>
              <strong>Vladimir Shashkov</strong>
              <small>Founder · 25+ years in business and marketing</small>
              <em>Founder background →</em>
            </span>
          </a>

          <div className="new-status">
            <span className="new-status-dot" aria-hidden="true" />
            PRE-SEED TECHNOLOGY PROJECT · OPEN TO PROFESSIONAL COLLABORATION
          </div>

          <div className="editorial-head">
            <div className="hero-mission">Professional marketing should not be a privilege of large companies.</div>
            <h1>Give a small business access to the work of a professional marketing team.</h1>
            <p className="founder-lead">
              Small companies face the same strategic questions as large ones: which markets to choose, which customers to serve, how to compete and where to invest. Yet they rarely have the resources for systematic research and marketing management.
            </p>
            <div className="new-proposition">
              <div className="new-proposition-label">ONE INTEGRATED SYSTEM · THREE CONNECTED CAPABILITIES</div>
              <h2>From a business question to informed marketing decisions.</h2>
              <p>
                Marketing Studio is a B2B software project designed to organise professional marketing work around a business question or self-assessment. The intended results range from a company diagnostic, market or competitor research and an evaluation of alternatives to strategy, annual plans, budgets and performance review. Owners need not organise the professional process themselves; they retain responsibility for business decisions.
              </p>
              <p><strong>Our innovation hypothesis:</strong> scale the professional process behind marketing results, not just the ability to generate answers. Our approach formalises marketing knowledge and methods so that they can govern AI-assisted work, evidence checks and connected decisions.</p>
              <div className="founder-action">
                <a className="founder-secondary" href="#innovation">Innovation &amp; research <span aria-hidden="true">↓</span></a>
                <a className="founder-secondary" href="#architecture">Explore the system <span aria-hidden="true">↓</span></a>
                <a className="founder-secondary" href="#stage">Development &amp; evidence <span aria-hidden="true">↓</span></a>
                <a className="founder-secondary" href="#research-collaboration">Independent expert review <span aria-hidden="true">→</span></a>
                <a className="founder-secondary" href="https://marketing-studio-product-demo.vercel.app/" target="_blank" rel="noopener noreferrer">Explore the demo <span aria-hidden="true">↗︎</span></a>
                <a className="founder-secondary" href="#pilot">Discuss a pilot <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <div className="hero-proof">
              <span>DEVELOPMENT STATUS</span>
              <strong>
                Documented methodology, research protocols, algorithmic and spreadsheet-based tools, and an interactive demonstration prototype exist. AI integration is underway in a separate experimental research runtime; the full integrated product is not yet complete.
              </strong>
            </div>
            <section aria-label="Documented development at a glance" style={{marginTop:20,padding:"clamp(16px,2.5vw,24px)",background:"#f4f7f1",border:"1px solid #cbd8cd"}}>
              <p style={{margin:"0 0 12px",color:"#236b4d",fontSize:11,fontWeight:800,letterSpacing:".09em"}}>DOCUMENTED DEVELOPMENT AT A GLANCE</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(135px,100%),1fr))",gap:10}}>
                {[["13","Marketing domains"],["185","Marketing entities"],["21","Draft professional operation specifications"],["AI runtime","Experimental integration · partial live test"]].map(([value,label])=><div key={value} style={{padding:"12px 10px",minWidth:0,background:"#e5efe3",borderTop:"2px solid #26734f"}}><strong style={{display:"block",color:"#173e32",fontSize:"clamp(18px,2.5vw,27px)",lineHeight:1.15}}>{value}</strong><small style={{display:"block",marginTop:6,color:"#496856",fontSize:12,lineHeight:1.4}}>{label}</small></div>)}
              </div>
              <p style={{margin:"14px 0 0",fontSize:14,lineHeight:1.5,color:"#365b49"}}>We welcome independent assessment of the innovation hypothesis, technological feasibility and experimental results. <a href="#research-collaboration" style={{fontWeight:700,color:"#175b43",textDecoration:"underline",textUnderlineOffset:3}}>Discuss an expert review →</a></p>
            </section>
          </div>
        </div>
      </header>

      <section className="startup-section en-evidence-section" id="innovation">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">INNOVATION &amp; RESEARCH FOUNDATIONS</div>
            <h2>Do not simplify the profession. Simplify access.</h2>
            <p>Consultants, specialised software and general-purpose AI provide valuable capabilities. Yet owners may still face barriers to obtaining and evaluating a coordinated professional result. Our research question is whether formalised methods and AI-assisted execution can reduce those barriers while maintaining acceptable quality.</p>
          </div>
          <div className="en-stage-grid">
            <article><span className="en-stage-mark">01</span><h3>Consultants and specialist expertise</h3><p>Specialists bring contextual judgement. A survey of 1,202 English SMEs identified cost and uncertain benefits as barriers to external advice.</p><p><strong>Our proposed response:</strong> reusable professional methods and clearly scoped results, designed to make expertise more accessible at a viable delivery cost.</p><a href="https://doi.org/10.1177/0263774X16665362" target="_blank" rel="noopener noreferrer">Mole, North &amp; Baldock (2017) ↗︎</a></article>
            <article><span className="en-stage-mark">02</span><h3>Specialised tools and platforms</h3><p>Digital tools offer useful functions. Research on small B2B firms identifies limited resources and marketing competence as barriers to digital marketing adoption.</p><p><strong>Our proposed response:</strong> Marketing Map and MASTER help define the work and connect the methods, so owners need not select and coordinate every tool themselves.</p><a href="https://doi.org/10.1016/j.indmarman.2022.01.022" target="_blank" rel="noopener noreferrer">Setkute &amp; Dibb (2022) ↗︎</a></article>
            <article><span className="en-stage-mark">03</span><h3>Marketing outsourcing</h3><p>External providers bring expertise, but information asymmetry and different expectations can complicate outsourcing relationships.</p><p><strong>Our proposed response:</strong> recorded methods, evidence and optional professional explanations help owners understand, challenge and approve results.</p><a href="https://doi.org/10.1177/14413582241303978" target="_blank" rel="noopener noreferrer">Digital marketing outsourcing research (2024) ↗︎</a></article>
            <article><span className="en-stage-mark">04</span><h3>General-purpose AI</h3><p>Research examines the ability of language models to make marketing knowledge accessible. A separate experiment with 758 knowledge workers found uneven performance effects across consulting tasks.</p><p><strong>Our proposed response:</strong> Method-to-Evidence specifies applicable methods, evidence and acceptance criteria; software and human review are intended to check results and identify gaps.</p><div><a href="https://doi.org/10.1016/j.ijresmar.2026.09.006" target="_blank" rel="noopener noreferrer">Burke, Matthe &amp; Leykin (2026) ↗︎</a><br/><a href="https://doi.org/10.1287/orsc.2025.21838" target="_blank" rel="noopener noreferrer">Dell’Acqua et al. (2026) ↗︎</a></div></article>
          </div>
          <div className="en-company-book"><strong>Where we propose to innovate</strong><p>Our proposed innovation is the organisation of professional work: start from the owner's need, determine applicable operations using a formalised professional model, execute and check the work, and retain knowledge for the next decision. The intended value is accessible, coherent and reviewable professional results. The research motivates this design; it does not establish its superiority.</p></div>
          <div className="en-company-book"><strong>A different approach to professional marketing</strong><p>Marketing Studio is designed around a formalised body of professional marketing knowledge and methods, rather than a collection of tools or AI-generated answers. Its intended advantage is the ability to organise, verify and connect professional work around a company's specific needs.</p><p>These advantages will be evaluated through comparative testing of result quality, evidence coverage, user effort and total delivery cost.</p></div>
        </div>
      </section>

      <section className="startup-section en-architecture" id="architecture">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">01 · PRODUCT ARCHITECTURE</div>
            <h2>Three capabilities. One company-specific marketing model.</h2>
            <p>
              Marketing Studio is not a collection of unrelated marketing apps. Its three areas are designed to work with the same evolving model of a company and to pass knowledge and results from one activity to another.
            </p>
          </div>
          <div className="en-architecture-grid">
            <article className="en-capability en-capability-primary">
              <span className="en-index">01</span>
              <div className="eyebrow">RESEARCH HARNESS</div>
              <h3>Business &amp; Competitive Intelligence</h3>
              <p>
                Structured research into companies, markets, customers, products and competitors using public information, source verification and repeatable analytical procedures.
              </p>
              <div className="en-output"><strong>Output</strong><span>Evidence-based research with sources, comparisons, findings and explicit knowledge limitations.</span></div>
            </article>
            <article className="en-capability">
              <span className="en-index">02</span>
              <div className="eyebrow">MARKETING MAP</div>
              <h3>Professional knowledge and company context</h3>
              <p>
                A connected model of 13 marketing domains and 185 entities provides the professional foundation for understanding a company's markets, customers, products, value and positioning.
              </p>
              <div className="en-output"><strong>Output</strong><span>A structured, evolving model of the company's marketing — not just a set of separate documents.</span></div>
            </article>
            <article className="en-capability">
              <span className="en-index">03</span>
              <div className="eyebrow">MARKETING MANAGEMENT SYSTEM</div>
              <h3>Strategy, planning, budget and control</h3>
              <p>
                Connected management tools that translate research and strategic choices into annual plans, resource allocation, execution and performance review.
              </p>
              <div className="en-output"><strong>Output</strong><span>Management decisions and plans connected to the same company model and supporting evidence.</span></div>
            </article>
          </div>
          <div style={{marginTop:32}} aria-label="Proposed methodological and technological architecture">
            <div className="sectionhead" style={{marginBottom:16}}><div className="eyebrow">METHODOLOGICAL &amp; TECHNOLOGICAL INNOVATION</div><h2>Professional knowledge governs professional work.</h2><p>Our original methodological development synthesises academic marketing knowledge and professional practice into an explicit model of the discipline and its operations. Marketing Map defines concepts and relationships; MASTER specifies how to act on them. The proposed execution layer uses both to organise work in the context of each company, whose facts, evidence and decisions are maintained separately in Marketing State.</p></div>
            <div style={{display:"grid",gap:12,border:"1px solid #cbd8cd",padding:"clamp(14px,3vw,28px)",background:"#f7f8f3"}}>
              <div style={{textAlign:"center",padding:12,background:"#e5efe3",color:"#173e32",fontWeight:700}}>Business question or self-assessment</div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↓</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:12}}>
                <div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>Marketing Map · domain knowledge</strong><p style={{margin:"6px 0 0"}}>Concepts, entities, relationships and applicable professional knowledge.</p></div>
                <div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>MASTER · professional methodology</strong><p style={{margin:"6px 0 0"}}>Operation contracts, inputs, outputs, methods, evidence and acceptance rules.</p></div>
              </div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↓</div>
              <div style={{background:"#173e32",color:"#fff",padding:20,textAlign:"center"}}><strong style={{color:"#fff"}}>Proposed execution layer</strong><p style={{color:"#e1ebe2",margin:"8px 0 0"}}>Compose applicable operations · Research Harness · AI-assisted analysis · deterministic checks · human approval · methodological returns</p></div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{border:"1px solid #a9c4b0",padding:16,background:"#e5efe3",textAlign:"center"}}><strong>Marketing State · company-specific knowledge</strong><p style={{margin:"6px 0 0"}}>Facts, hypotheses, evidence, decisions and dependencies · reuse valid knowledge · flag affected decisions for review.</p></div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{textAlign:"center",padding:12,background:"#fff",border:"1px solid #cbd8cd"}}><strong>Professional results · strategy · plan · budget · control</strong><p style={{margin:"6px 0 0"}}>New observations feed back into knowledge and decisions.</p></div>
              <small>Target functional architecture. The routing role of the domain model and integrated execution require validation.</small>
            </div>
          </div>
          <div className="en-stage-grid" style={{marginTop:22}}>
            <article><span className="en-stage-mark">01</span><h3>Method-to-Evidence</h3><p>Professional operation contracts specify applicability, inputs, methods, outputs and evidence criteria. The proposed runtime selects and composes work, requests missing evidence and returns to unmet prerequisites rather than forcing a conclusion.</p><b>Methodological design</b></article>
            <article><span className="en-stage-mark">02</span><h3>Decision Dependency &amp; Revision</h3><p>Marketing State is intended to retain company facts, hypotheses, evidence and decisions with explicit relationships. Changed evidence should flag affected decisions for review while preserving valid independent work.</p><b>Target mechanism</b></article>
            <article><span className="en-stage-mark">03</span><h3>Progressive Professional Disclosure</h3><p>Owners can seek a result or learn through their own business work. Optional access to methods, evidence, alternatives and decision grounds is designed to support understanding without making a marketing course a prerequisite. Explanations should reflect recorded professional work, not merely a generated justification.</p><b>User experience hypothesis</b></article>
            <article><span className="en-stage-mark">04</span><h3>Methodology, AI, software and human judgement</h3><p>The professional domain model and operation rules are intended to guide AI independently of a particular language model. Software coordinates checks and state; AI assists intellectual operations; people provide context and approve decisions.</p><b>Proposed execution architecture</b></article>
          </div>
          <div className="en-company-book"><strong>Learn through real work</strong><p>The demonstration includes contextual learning pathways: why a research question matters, how evidence is assessed, why a strategy is chosen and how execution is reviewed. In the proposed product, this optional learning approach spans all three modes of use.</p></div>
          <div className="en-architecture-note">
            <strong>Our methodological foundation · Marketing Map &amp; MASTER</strong>
            <p>
              Marketing Map structures 13 domains of professional marketing knowledge. MASTER formalises professional work: its current draft documents 21 operations with inputs, methods, outputs, dependencies and quality gates. These are documented intellectual assets, developed through synthesis, specification and experimental refinement. The proposed execution layer builds on them.
            </p>
          </div>
        </div>
      </section>

      <section className="startup-section en-map-section" id="map">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">02 · MARKETING MAP</div>
            <h2>Marketing decisions are connected. The system must show how.</h2>
            <p>
              A business question rarely belongs to one marketing concept. Explore how a question can lead to related entities, methods and decisions.
            </p>
          </div>
          <div className="en-map-demo">
            <div className="en-map-questions" role="group" aria-label="Choose a business question">
              {mapExamples.map((item, index) => (
                <button key={item.id} type="button" className={mapChoice === index ? "is-selected" : ""} aria-pressed={mapChoice === index} onClick={() => setMapChoice(index)}>
                  <span>0{index + 1}</span><strong>{item.question}</strong><b aria-hidden="true">→</b>
                </button>
              ))}
            </div>
            <div className="en-map-answer" aria-live="polite">
              <div className="eyebrow">CONNECTED ENTITIES</div>
              <div className="en-map-chain">
                {selectedMap.chain.map((item, index) => <span key={item}>{item}{index < selectedMap.chain.length - 1 && <i aria-hidden="true">→</i>}</span>)}
              </div>
              <h3>{selectedMap.title}</h3>
              <p>{selectedMap.text}</p>
              <small>Concept demonstration. This interactive example does not run an actual company analysis or save results.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="startup-section en-management-section" id="management">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">03 · MARKETING MANAGEMENT</div>
            <h2>From understanding the market to managing action.</h2>
            <p>
              Four connected management instruments form a professional cycle. Each one depends on the decisions and information established before it.
            </p>
          </div>
          <div className="en-management-tabs" role="tablist" aria-label="Management instruments">
            {managementTools.map((tool, index) => (
              <button key={tool.name} type="button" role="tab" aria-selected={managementChoice === index} className={managementChoice === index ? "is-selected" : ""} onClick={() => setManagementChoice(index)}>
                <span>0{index + 1}</span><strong>{tool.name}</strong>
              </button>
            ))}
          </div>
          <div className="en-management-panel" role="tabpanel">
            <div>
              <div className="eyebrow">THE CENTRAL QUESTION</div>
              <h3>{selectedTool.question}</h3>
              <p>{selectedTool.detail}</p>
              <div className="en-output"><strong>Intended output</strong><span>{selectedTool.result}</span></div>
            </div>
            <aside>
              <span>DEVELOPMENT STATUS</span>
              <p>{selectedTool.stage}</p>
            </aside>
          </div>
          <div className="en-cycle-line">STRATEGY <i>→</i> ANNUAL PLAN <i>→</i> BUDGET <i>→</i> MANAGEMENT &amp; CONTROL <i>→</i> REVIEW</div>
        </div>
      </section>

      <section className="startup-section en-evidence-section" id="progress">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">PRODUCT PROGRESS</div>
            <h2>Start with a business question or a self-assessment.</h2>
            <p>The working web self-assessment prototype guides initial checks through five business scenarios or a general review of 13 marketing areas. It uses predefined routes and questions, not automated verification of external evidence.</p>
          </div>
          <div className="en-architecture-note"><strong>Explore the current demonstration</strong><p>Follow a prepared company scenario from a business question to research, a strategic choice, a plan and a review. <a href="#stage" style={{color:"inherit",textDecoration:"underline"}}>See the development status and research evidence →</a></p></div>
        </div>
      </section>

      <section className="startup-section en-evidence-section">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">04 · EVIDENCE AND TRACEABILITY</div>
            <h2>From public sources to decisions — without hiding uncertainty.</h2>
            <p>
              The research approach is designed to distinguish documented facts, company claims, analytical interpretations, hypotheses and unanswered questions.
            </p>
          </div>
          <div className="en-evidence-flow">
            {["Public source", "Verified fact", "Comparison & context", "Finding & limitation", "Decision to consider"].map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}
          </div>
          <p className="en-evidence-note">
            A product catalogue does not prove sales. A project reference does not automatically establish who purchased the product. A hypothesis is not presented as a fact. Important findings should remain traceable to their sources and dates.
          </p>
        </div>
      </section>

      <section className="startup-section en-company-model">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">05 · THE COMPANY'S MARKETING KNOWLEDGE</div>
            <h2>A living marketing model, not a folder of disconnected reports.</h2>
            <p>
              Research, definitions, assumptions, decisions and results are intended to accumulate in one structured company knowledge environment — so that previous work can inform the next question.
            </p>
          </div>
          <div className="en-company-model-grid">
            <div><span>MARKET</span><strong>Markets &amp; alternatives</strong><small>Demand, competitors, industry forces</small></div>
            <div><span>CUSTOMER</span><strong>Segments &amp; buying needs</strong><small>ICP, decision-makers, jobs and criteria</small></div>
            <div><span>OFFER</span><strong>Products &amp; value</strong><small>Value proposition, positioning, evidence</small></div>
            <div><span>GO-TO-MARKET</span><strong>Sales &amp; channels</strong><small>Routes to market, promotion, customer journey</small></div>
            <div><span>MANAGEMENT</span><strong>Strategy &amp; resources</strong><small>Objectives, initiatives, plans, budget</small></div>
            <div><span>LEARNING</span><strong>Results &amp; change</strong><small>Performance, assumptions, revisions</small></div>
          </div>
          <div className="en-company-book">
            <strong>The Marketing Book of the Company</strong>
            <p>
              A proposed consolidated view of the company's marketing model — a way to understand its current state, decisions, evidence and priorities. It is a product concept under development, not a finished automated feature.
            </p>
          </div>
        </div>
      </section>

      <section className="startup-section en-stage-section" id="stage">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">06 · CURRENT DEVELOPMENT STAGE</div>
            <h2>What exists today — and what is still being built.</h2>
            <p>
              The current evidence and next milestones are distinguished below.
            </p>
          </div>
          <div className="en-stage-grid">
            <article><span className="en-stage-mark">01</span><h3>Methodological foundations</h3><p>Marketing Map, MASTER, documented research protocols, strategy, annual planning and budget methodologies and spreadsheet-based instruments. A web self-assessment demonstration illustrates predefined routes.</p><b>Developed / documented</b></article>
            <article><span className="en-stage-mark">02</span><h3>Research and analytical experiments</h3><p>Ten simulated cases tested the methodology. Manually guided research experiments using real company information revealed evidence gaps; these are distinct from the experimental AI runtime tests. An independent industrial B2B marketing expert reviewed research outputs and product concepts; feedback informed improvements.</p><b>Developed / tested experimentally</b></article>
            <article><span className="en-stage-mark">03</span><h3>AI integration and runtime development</h3><p>An experimental Research Harness runtime connects model calls, agent orchestration, web search and source reading, with persistent research records and validation rules. Offline checks and a partial live company-research run have been completed; the live run stopped at a model-call timeout before final review. The next milestone is a complete, validated workflow connecting research, evidence checks and reusable company knowledge.</p><b>Experimental implementation / integration in progress</b></article>
            <article><span className="en-stage-mark">04</span><h3>Commercial validation</h3><p>Customer discovery, pilot testing, willingness-to-pay research and refinement of the business model with SMEs.</p><b>Next validation stage</b></article>
          </div>
          <div className="en-company-book"><strong>Research informs the design</strong><p>Manually guided competitive research exposed missed competitors, late discovery of relevant product records, differences between search paths and persistent errors. These observations motivate proposed coverage checks, adaptive search, evidence tracking and independent verification. They are diagnostic findings, not performance benchmarks for an autonomous product.</p></div>
          <div className="en-company-book"><strong>A bounded technical demonstration</strong><p>In a prepared fictional company model containing 27 records, a rule-based dependency experiment flagged three records for review after a hypothetical evidence change; the other 24 were not flagged in this test. This illustrates selective revision on a fixed example; it does not establish general accuracy, automatic strategy revision or a deployed decision engine.</p></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(180px,100%),1fr))",gap:10,marginTop:12}} aria-label="Illustrative dependency experiment">{["Buyer evidence changes","Advantage hypothesis requires review","Dependent growth decision requires review"].map((label,i)=><div key={label} style={{border:"1px solid #cbd8cd",padding:14,background:"#fff"}}><small>0{i+1}</small><p style={{margin:"5px 0 0"}}><strong>{label}</strong></p></div>)}</div>
          <div className="sectionhead" style={{marginTop:32,marginBottom:16}}><div className="eyebrow">THREE INDEPENDENT SCALES OF USE</div><h2>Start where your business needs help.</h2></div>
          <div className="en-company-model-grid">
            <div><span>INDIVIDUAL WORK</span><strong>One professional result</strong><small>For example, a source-linked competitor comparison, a diagnostic profile or a review of a market-entry proposal.</small></div>
            <div><span>CONNECTED WORK</span><strong>Build on earlier results</strong><small>For example, reuse validated research when assessing positioning, offers and strategic alternatives.</small></div>
            <div><span>ONGOING MANAGEMENT</span><strong>Manage continuously</strong><small>Translate strategic choices into annual plans, budgets, performance measures and corrective decisions.</small></div>
          </div>
          <p className="en-evidence-note">These are proposed independent modes, not compulsory stages. Optional contextual learning spans all three.</p>
          <div className="en-company-book en-commercial-model">
            <strong>Product-led commercial model</strong>
            <p>
              The first commercial hypothesis is a bounded competitive research service for small technical and industrial B2B firms: identify relevant competitors, compare their offers against customer needs, and deliver a source-linked report with findings, limitations and decision implications. Validate this paid result before expanding to connected work and optional ongoing software access. Reusable methods and accumulated company knowledge are intended to support repeat use without assigning a consultant to every company. Pricing, demand, human effort and delivery costs still need validation. There are no paying software customers or confirmed pilots yet.
            </p>
          </div>
        </div>
      </section>

      <section className="startup-section en-founder-section" id="founder">
        <div className="wrap founder-editorial">
          <Image src="/about-photo.webp" alt="Vladimir Shashkov, founder of Marketing Studio" width={640} height={800} />
          <div>
            <div className="eyebrow">THE FOUNDER</div>
            <h2>Built from experience inside businesses.</h2>
            <p className="founder-voice">
              I have spent more than 25 years working across marketing, business development, technology and operations. My experience has shown me that marketing decisions cannot be separated from a company's products, sales, capabilities and ability to deliver on its promises.
            </p>
            <div className="founder-credentials">
              <div>25+ years in business development, marketing and management</div>
              <div>Executive MBA · Graduate School of Management, Saint Petersburg State University</div>
              <div>Operations Management · HKUST Business School, Hong Kong</div>
              <div>Engineering degree with honours · Software for Computer and Automated Systems</div>
              <div>Project management (PMBOK 7), quality management and organizational change</div>
              <div>Experience leading multidisciplinary teams, selecting suppliers and managing external delivery quality</div>
              <div>Experience across industrial, technology, consumer and service businesses</div>
            </div>
            <div className="founder-name">Vladimir Shashkov <span>· Founder</span></div>
            <a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20SME%20pilot">Contact the founder →</a>
          </div>
        </div>
      </section>

      <section className="startup-section pilot en-pilot-section" id="pilot">
        <div className="wrap">
          <div className="collab-intro">
            <div>
              <div className="eyebrow">PILOT COLLABORATION</div>
              <h2>Help test professional marketing tools against real SME challenges.</h2>
            </div>
            <p>
              We seek collaboration with SME owners, marketers, researchers and technology partners. The next stage plans customer interviews and 3–5 pilot firms, subject to implementation and recruitment. Compare the same tasks against existing alternatives on accepted result quality, evidence coverage, revision accuracy, human effort and full delivery cost. Commercial validation will measure client acceptance, willingness to pay and repeat use.
            </p>
          </div>
          <div className="en-pilot-grid">
            <article><span>01 / SMEs</span><h3>For business owners and managers</h3><p>Bring a real marketing or business question. Help assess whether the research and decision process is useful for your company.</p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20SME%20pilot">Discuss an SME pilot →</a></article>
            <article><span>02 / PROFESSIONALS</span><h3>For marketers and consultants</h3><p>Review the methodology, challenge the analytical logic and identify what would be needed for professional use.</p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Professional%20feedback">Share professional feedback →</a></article>
            <article><span>03 / PARTNERS</span><h3>For ecosystem and technology partners</h3><p>Explore collaboration around product development, access to SMEs, research and market validation.</p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Partnership">Explore collaboration →</a></article>
          </div>
          <div className="en-company-book" id="research-collaboration" style={{marginTop:28,scrollMarginTop:24}}><strong>Independent expert assessment &amp; research collaboration</strong><p>We invite innovation experts, researchers, industry professionals and entrepreneurship organisations to assess the originality of our approach, its technological feasibility and potential advantages over existing ways of organising professional marketing work.</p><p>For an initial review, we can provide selected professional operation specifications, architecture documents, interactive prototypes and experimental reports, including observed results and limitations. We welcome critical feedback on the evidence to date and the next validation milestones, as well as opportunities for research and technical collaboration.</p><p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Research%20collaboration">Discuss research and expert collaboration →</a></p><p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Expert%20review%20materials">Request materials for expert review →</a></p></div>
          <div className="en-pilot-footer">
            <strong>Start with one real business question.</strong>
            <span>Direct contact with the founder · No purchase commitment</span>
          </div>
        </div>
      </section>

      <footer className="en-footer">
        <div className="wrap">
          <a className="brand" href="#top"><strong>MARKETING STUDIO</strong><span>Professional marketing management for SMEs</span></a>
          <div><a href="mailto:vladimir.v.shashkov@gmail.com">Email</a><a href="https://t.me/ShashkovVlad" target="_blank" rel="noreferrer">Telegram</a><a href="#founder">Founder profile</a></div>
          <small>Vladimir Shashkov · Marketing Studio · Project in development</small>
        </div>
      </footer>
    </main>
  );
}
