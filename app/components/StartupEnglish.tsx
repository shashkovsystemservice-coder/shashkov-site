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
    stage: "Documented methodology and spreadsheet-based instrument; limited interactive prototype exists. Full software implementation and integration are in development.",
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

      <header className="startup-hero en-hero" id="intro">
        <div className="wrap">
          <div className="en-overview">
            <div className="new-status"><span className="new-status-dot" aria-hidden="true" />PRE-SEED TECHNOLOGY PROJECT</div>
            <div className="hero-mission">Professional marketing should not be a privilege of large companies.</div>
            <h1>Give a small business access to the work of a professional marketing team.</h1>
            <p className="en-overview-intro">Marketing Studio is developing a B2B software system to help SME owners obtain professional marketing results without having to define the specialist task or method in advance. <strong>Simple interaction. Professional depth. Clear, actionable results.</strong></p>
            <p className="en-overview-innovation"><strong>Our innovation hypothesis: reorganising professional marketing work.</strong> A software system is designed to determine what work an SME needs, govern its AI-assisted execution through professional methods and evidence checks, and preserve the grounds of results for selective review when information changes. The aim is to reduce the need for prior marketing expertise without simplifying the profession itself, while helping SMEs build their own capacity to manage marketing.</p>
            <div className="en-overview-actions">
              <a className="en-review-primary" href="#research-collaboration">Independent expert assessment <span aria-hidden="true">→</span></a>
              <a className="en-review-secondary" href="https://marketing-studio-product-demo.vercel.app/" target="_blank" rel="noopener noreferrer">Explore interactive demo <span aria-hidden="true">↗︎</span></a>
            </div>
            <p className="en-evidence-note"><strong>Evidence at a glance:</strong> documented professional rules, an offline acceptance check and a bounded selective-revision experiment. <a href="#innovation-evidence">See findings and limits →</a></p>
            <section className="en-overview-evidence" aria-label="Documented development at a glance">
              <div className="en-overview-label">DOCUMENTED DEVELOPMENT AT A GLANCE</div>
              <div className="en-overview-metrics">
                {[["13","Marketing domains"],["185","Marketing entities"],["21","MASTER RC5 draft operation cards"],["AI runtime","Experimental integration · partial live test"]].map(([value,label])=><div key={value}><strong>{value}</strong><small>{label}</small></div>)}
              </div>
            <div className="hero-proof">
              <span>DEVELOPMENT STATUS</span>
              <strong>
                Documented methodology, research protocols, algorithmic and spreadsheet-based tools, and an interactive demonstration prototype exist. AI integration is underway in a separate experimental research runtime; the full integrated product is not yet complete.
              </strong>
            </div>
            </section>
            <nav className="en-overview-links" aria-label="Explore the project in detail">
              <a href="#professional-route">Customer scenario <span aria-hidden="true">↓</span></a>
              <a href="#innovation">Innovation &amp; research <span aria-hidden="true">↓</span></a>
              <a href="#architecture">Architecture <span aria-hidden="true">↓</span></a>
              <a href="#stage">Development &amp; evidence <span aria-hidden="true">↓</span></a>
              <a href="#pilot">Pilot collaboration <span aria-hidden="true">↓</span></a>
            </nav>
            <div className="en-overview-context">
              <div>
                <p className="en-context-label">THE BUSINESS NEED</p>
                <p>Small companies face the same strategic marketing questions as large ones, but often lack comparable professional and financial resources. Access to expertise is not just a question of buying tools or advice: someone must determine what professional work is needed and judge whether its results are sufficient.</p>
              </div>
              <div>
                <p className="en-context-label">ONE PROPOSED INTEGRATED SYSTEM · THREE CONNECTED CAPABILITIES</p>
                <h2>From a business question to informed marketing decisions.</h2>
                <p>The intended results range from a company diagnostic, market or competitor research and an evaluation of alternatives to strategy, annual plans, budgets and performance review. Owners need not organise the professional process themselves; they retain responsibility for business decisions.</p><p>For example, a company considering a new market could obtain a competitor comparison with source-linked findings, evidence gaps and implications for its decision.</p>
              </div>
            </div>
            <section className="en-company-book" style={{margin:"24px 0"}} aria-labelledby="ms-three-outcomes">
              <div className="eyebrow">THREE COMPLEMENTARY OUTCOMES</div>
              <h2 id="ms-three-outcomes">Solve a business problem. Build knowledge. Develop expertise.</h2>
              <p>Professional marketing work is the primary purpose. The same work is intended to produce three complementary outcomes:</p>
              <div className="en-company-model-grid" style={{marginTop:16}}>
                <div><span>01 · PROFESSIONAL RESULT</span><strong>Get the work done</strong><small>Research, analysis, strategy or a management decision supported by appropriate methods and evidence.</small></div>
                <div><span>02 · COMPANY KNOWLEDGE</span><strong>Keep what has been learned</strong><small>Retain verified facts, assumptions, decision grounds and dependencies in Marketing State for subsequent work.</small></div>
                <div><span>03 · USER CAPABILITY</span><strong>Build professional autonomy through real work</strong><small>Optionally explore method selection, evidence and alternatives through the company's own business questions, with the aim of developing independent judgement and the ability to manage subsequent work.</small></div>
              </div>
              <p className="en-evidence-note">The third outcome is a capability-development hypothesis, not a demonstrated learning effect or a substitute for professional education. The system is intended to strengthen human judgement, not replace it.</p>
            </section>
            <div className="en-overview-founder">
          <a className="founder-intro" href="#founder" aria-label="About the founder Vladimir Shashkov">
            <Image src="/about-photo.webp" alt="Vladimir Shashkov" width={80} height={80} />
            <span>
              <strong>Vladimir Shashkov</strong>
              <small>Founder · 25+ years in business and marketing</small>
              <em>Founder background →</em>
            </span>
          </a>
            </div>
          </div>
        </div>
      </header>

      <section className="startup-section" id="professional-route">
        <div className="wrap">
          <div className="sectionhead en-route-intro"><div className="eyebrow">THE CUSTOMER EXPERIENCE · TARGET SCENARIO</div><h2>What professional work could look like.</h2><p>The initial commercial hypothesis is a source-linked competitive research result for small technical and industrial B2B firms. The broader product is designed for individual work, connected work and ongoing marketing management.</p></div>
          <figure className="en-connected-route-figure" aria-labelledby="en-connected-route-title" style={{margin:"24px 0",padding:"clamp(16px,3vw,28px)",border:"1px solid #cbd8cd",borderRadius:12,background:"#fff"}}>
            <style>{`@media print { .en-connected-route-figure {break-before:auto;page-break-before:auto;break-inside:avoid;page-break-inside:avoid;padding:10px !important;margin:12px 0 !important;} .en-connected-route-grid {grid-template-columns:repeat(2,minmax(0,1fr)) !important;column-gap:32px !important;row-gap:26px !important;break-inside:avoid;page-break-inside:avoid;} .en-connected-route-grid article {padding:8px !important;} .en-connected-route-figure p {font-size:9pt !important;line-height:1.25 !important;} }`}</style>
            <h3 id="en-connected-route-title" style={{marginTop:0}}>One business question, one connected professional route</h3>
            <div style={{background:"#173e32",color:"#fff",padding:14,textAlign:"center",borderRadius:6}}><small style={{color:"#e1ebe2"}}>ILLUSTRATIVE TARGET SCENARIO · TECHNICAL B2B COMPANY</small><p style={{color:"#fff",fontWeight:700,margin:"6px 0 0"}}>Should we enter a new market?</p></div>
            <div className="en-connected-route-grid" style={{display:"grid",gap:26,marginTop:24}}>
              {[
                ["01 · Determine the work","Use the question, company context and, where useful, self-assessment to identify the relevant market and buying needs."],
                ["02 · Compose methods","Use Marketing Map and MASTER to choose applicable operations, prerequisites and necessary evidence."],
                ["03 · Execute","Research Harness, AI-assisted operations and specialised methods collect and compare relevant information."],
                ["04 · Check acceptance","Insufficient evidence triggers a return, further research or a qualified conclusion rather than unconditional acceptance."],
                ["05 · Support the decision","Present findings, alternatives and limitations. The owner can examine the reasoning and makes the final choice; Marketing State retains the supporting grounds."],
                ["06 · Respond to change","If a critical buyer requirement changes, flag dependent findings and decisions while retaining unaffected work."]
              ].map(([title,detail],i)=><article key={title} className={`en-connected-step en-connected-step-${i+1}`} style={{padding:14,border:"1px solid #cbd8cd",background:"#edf4ed",borderRadius:6,position:"relative"}}><strong>{title}</strong><p style={{margin:"6px 0 0"}}>{detail}</p>{i<5 && <span className="en-route-arrow" aria-hidden="true">↓</span>}</article>)}
            </div>
            <div style={{marginTop:10,border:"1px dashed #819b85",padding:10,textAlign:"center",fontSize:".85rem"}}>Feedback and return paths: insufficient grounds → affected prerequisite; changed evidence → dependent decision review.</div>
            <figcaption className="en-evidence-note">Illustrative target scenario, not a completed client project or integrated runtime demonstration. Routes may branch or return. Comparative validation remains a development milestone.</figcaption>
          </figure>

        </div>
      </section>

      <section className="startup-section en-evidence-section" id="innovation">
        <style>{`
.en-mechanism-grid {display:grid;grid-template-columns:minmax(0,1fr);gap:10px;margin:16px 0;}
.en-mechanism-grid article {min-width:0;}
.en-mechanism-grid h3 {font-size:clamp(1.05rem,1.7vw,1.3rem);line-height:1.25;margin:7px 0;overflow-wrap:normal;}
.en-mechanism-grid p {margin:6px 0;}
.en-mechanism-grid small {font-size:.7rem;letter-spacing:.04em;font-weight:700;}
@media screen and (min-width:1000px) {.en-mechanism-grid {grid-template-columns:repeat(3,minmax(0,1fr));}}
.en-innovation-comparison > div {border-radius:6px;}
.en-innovation-comparison p {margin:6px 0 0;}
.en-innovation-contribution strong {font-size:1.15em;}
#innovation .en-stage-grid article > p:last-child {border-left:3px solid #659081;padding:10px 12px;background:#edf4ed;margin-top:14px;}
#innovation .en-stage-grid article > p {line-height:1.65;}
.en-target-architecture > div[aria-hidden] {font-size:1.25rem;line-height:1;} @media print {.sn-en .en-target-architecture > div[aria-hidden] {font-size:8pt !important;line-height:1 !important;}}
.en-connected-route-grid {grid-template-columns:repeat(2,minmax(0,1fr));column-gap:42px !important;row-gap:34px !important;}
.en-connected-step-3 {grid-column:2;grid-row:2;}
.en-connected-step-4 {grid-column:1;grid-row:2;}
.en-connected-step-5 {grid-column:1;grid-row:3;}
.en-connected-step-6 {grid-column:2;grid-row:3;}
.en-route-arrow {position:absolute;display:block;width:24px;height:24px;text-align:center;color:#317554;font-size:20px;line-height:24px;font-weight:700;z-index:1;pointer-events:none;}
.en-connected-step-1 .en-route-arrow,.en-connected-step-5 .en-route-arrow {right:-34px;top:calc(50% - 12px);transform:rotate(-90deg);}
.en-connected-step-3 .en-route-arrow {left:-34px;top:calc(50% - 12px);transform:rotate(90deg);}
.en-connected-step-2 .en-route-arrow,.en-connected-step-4 .en-route-arrow {bottom:-30px;left:calc(50% - 12px);}
.en-stage-status {display:inline-block;padding:5px 9px;border-radius:4px;max-width:100%;line-height:1.4;}
.en-status-documented {background:#e3eee5;color:#214d37 !important;}
.en-status-tested {background:#e0eaf1;color:#294e69 !important;}
.en-status-pending {background:#f2eadb;color:#795b27 !important;}
@media screen and (max-width:680px) {
.en-connected-route-grid {grid-template-columns:minmax(0,1fr);}
.en-connected-route-grid .en-connected-step {grid-column:auto;grid-row:auto;}
.en-connected-route-grid .en-route-arrow {bottom:-30px;top:auto;left:calc(50% - 12px);right:auto;transform:none;}
.en-target-architecture {overflow-wrap:anywhere;}
}
@media print {
.en-connected-route-grid {column-gap:32px !important;row-gap:26px !important;}
.en-route-arrow {width:20px;height:20px;font-size:16px;line-height:20px;}
.en-connected-step-1 .en-route-arrow,.en-connected-step-5 .en-route-arrow {right:-27px;top:calc(50% - 10px);}
.en-connected-step-3 .en-route-arrow {left:-27px;top:calc(50% - 10px);}
.en-connected-step-2 .en-route-arrow,.en-connected-step-4 .en-route-arrow {bottom:-24px;left:calc(50% - 10px);}
.en-innovation-comparison > div {break-inside:avoid;}
.en-innovation-contribution,.en-stage-status {print-color-adjust:exact;-webkit-print-color-adjust:exact;}
.sn-en {overflow:visible !important;min-height:0 !important;}
.sn-en .startup-section,.sn-en .startup-hero {min-height:0 !important;overflow:visible !important;padding-top:14px !important;padding-bottom:14px !important;}
.sn-en .en-stage-grid {display:block !important;}
.sn-en .en-stage-grid article {display:block !important;break-inside:avoid;page-break-inside:avoid;margin-bottom:8px;padding:12px !important;}
.sn-en .en-stage-grid article > .en-stage-mark {display:block;margin-bottom:4px;}
.sn-en .en-stage-grid p {margin-bottom:8px !important;line-height:1.4 !important;}
.sn-en .en-stage-status {white-space:normal;break-before:avoid;}
.sn-en .en-company-book {display:block !important;break-inside:auto;page-break-inside:auto;padding:14px !important;}
.sn-en .en-company-book > strong {display:block;margin:0 0 6px;break-after:avoid;}
.sn-en .en-company-book > p {margin:0 0 8px;}
.sn-en .en-commercial-model {break-inside:avoid;page-break-inside:avoid;}
.sn-en .en-strategy-print {break-inside:avoid !important;page-break-inside:avoid !important;font-size:9pt;padding:10px !important;}
.sn-en .en-strategy-flow {display:block !important;max-width:none !important;margin:6px 0 !important;font-size:9pt !important;line-height:1.15 !important;}
.sn-en .en-strategy-flow > div {margin:3px 0 !important;}
.sn-en .en-strategy-flow div {padding:4px !important;}
.sn-en .en-strategy-flow div[aria-hidden] {padding:0 !important;}
.sn-en .en-strategy-print p,.sn-en .en-strategy-print figcaption {font-size:9pt !important;line-height:1.25 !important;}
.sn-en .en-target-architecture > small {display:block;break-before:avoid;}
.sn-en .en-capability {display:block !important;break-inside:avoid;page-break-inside:avoid;}
.sn-en h1,.sn-en h2,.sn-en h3,.sn-en .eyebrow {break-inside:avoid;page-break-inside:avoid;break-after:avoid;page-break-after:avoid;}
.sn-en .en-mechanism-grid {display:block !important;margin:8px 0 !important;}
.sn-en .en-mechanism-grid article {display:block !important;break-inside:avoid;page-break-inside:avoid;margin:0 0 7px;padding:9px !important;}
.sn-en .en-mechanism-grid h3 {font-size:12pt !important;line-height:1.2 !important;}
.sn-en .en-mechanism-grid p {font-size:9pt !important;line-height:1.3 !important;}
.sn-en .en-route-intro {break-inside:avoid;break-after:avoid;page-break-after:avoid;margin-bottom:6px !important;}
.sn-en .en-connected-route-figure {break-inside:auto !important;page-break-inside:auto !important;}
.sn-en .en-connected-route-grid {break-inside:avoid;page-break-inside:avoid;}
.sn-en .en-founder-section .wrap {display:block !important;min-height:0 !important;}
.sn-en .en-founder-section img {max-height:110px !important;width:auto !important;object-fit:contain !important;}
.sn-en .founder-credentials > div {break-inside:avoid;page-break-inside:avoid;}

}
`}</style>
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">INNOVATION &amp; RESEARCH FOUNDATIONS</div>
            <h2>Do not simplify the profession. Simplify access.</h2>
            <p><strong>Access to tools is not the same as access to professional expertise.</strong> Two connected barriers follow. First, an owner without a dedicated marketing team may lack the expertise to define the right professional task, select methods and assess the result. Second, consultants, specialised platforms and general-purpose AI have limitations of their own. A lack of in-house expertise can compound the difficulty of using them effectively. Marketing Studio is designed to address both barriers together.</p>
            <p>A 2025 US industry survey found that 54% of small business owners managed marketing without an employee or internal team (<a href="https://www.brightlocal.com/research/smb-marketing-2025/" target="_blank" rel="noopener noreferrer">BrightLocal, 2025 industry survey ↗︎</a>). The OECD identifies skills, time and costs as barriers to targeted technology integration (<a href="https://doi.org/10.1787/bf5a9816-en" target="_blank" rel="noopener noreferrer">OECD D4SME, 2026 ↗︎</a>). Research also finds that GenAI's ability to bridge expertise gaps depends on the user's expertise and the task (<a href="https://digitaleconomy.stanford.edu/publication/the-genai-wall-effect-examining-the-limits-to-horizontal-expertise-transfer-between-occupational-insiders-and-outsiders/" target="_blank" rel="noopener noreferrer">Stanford/HBS working paper, 2025 ↗︎</a>).</p>
          </div>
          <div className="en-stage-grid">
            <article><span className="en-stage-mark">01</span><h3>Professional consultants and external specialists</h3><p><strong>Assessing the fit and quality of external expertise.</strong> Costs include specialist time and, where needed, further research and data.</p><p>Four microenterprise consulting cases highlighted the need for adapted methods, joint problem definition and follow-up (<a href="https://doi.org/10.53703/001c.151292" target="_blank" rel="noopener noreferrer">Garrido-Lopez et al., 2026 ↗︎</a>). A study of a large-company engagement found that clients continually evaluate consultants' expertise (<a href="https://vbn.aau.dk/en/publications/expertise-put-to-the-test-how-clients-continually-assess-the-wort/" target="_blank" rel="noopener noreferrer">Elmholdt et al., 2025 ↗︎</a>). The OECD identifies episodic external digital expertise and limited knowledge transfer as risks of dependence on providers (<a href="https://www.oecd.org/en/publications/western-balkans-enterprise-survey_a1b14188-en/full-report/component-4.html" target="_blank" rel="noopener noreferrer">OECD, 2026 ↗︎</a>).</p><p><strong>Our proposed response:</strong> reusable, adaptable methods, recorded evidence and decision grounds, persistent company knowledge and contextual learning — with the aim of reducing cost and coordination effort.</p></article>
            <article><span className="en-stage-mark">02</span><h3>Specialised tools and platforms</h3><p><strong>Choosing the right work and connecting tools.</strong> A tool may perform a specific task well without establishing whether that task is the work the company needs most. The owner may still need to select and connect tools.</p><p>The OECD's UK study identifies difficulty choosing digital tools that meet specific operational needs (<a href="https://www.oecd.org/en/publications/sme-technology-adoption-in-the-united-kingdom_5f25ce2a-en/full-report/main-findings-from-the-consultation-process_5320b0bc.html" target="_blank" rel="noopener noreferrer">OECD, 2026 ↗︎</a>). Research on engineering SME tool stacks identifies integration, human, organisational, methodological and cost factors affecting implementation (<a href="https://journals.sagepub.com/doi/10.1177/18479790251383180" target="_blank" rel="noopener noreferrer">Balder et al., 2025 ↗︎</a>).</p><p><strong>Our proposed response:</strong> determine applicable work from Marketing Map, MASTER and company context, then connect its results within a shared company model rather than requiring owners to coordinate every tool themselves.</p></article>
            <article><span className="en-stage-mark">03</span><h3>General-purpose AI</h3><p><strong>Professional reliability depends on task formulation and verification.</strong> Access to AI does not guarantee appropriate task formulation, sound professional methods or a reliable result.</p><p>A pilot study of 81 B2B market-research outputs from ChatGPT, Gemini and Perplexity found differences by prompt design and tool, and proposed rules for accepting, reviewing or redoing work (<a href="https://doi.org/10.1108/jbim-07-2025-0700" target="_blank" rel="noopener noreferrer">Saxena &amp; Mahajan, 2026 ↗︎</a>). In scientific synthesis, a specialised retrieval architecture improved citation accuracy compared with a general-purpose model (<a href="https://pubmed.ncbi.nlm.nih.gov/41639446/" target="_blank" rel="noopener noreferrer">Asai et al., Nature, 2026 ↗︎</a>). A developer's study found that reasoning-model explanations could omit factors influencing the answer (<a href="https://www.anthropic.com/research/reasoning-models-dont-say-think" target="_blank" rel="noopener noreferrer">Anthropic research, 2025 ↗︎</a>).</p><p><strong>Our proposed response:</strong> professional operation contracts and evidence requirements govern AI-assisted work. Recorded methods, sources, checks and decision grounds support review, rather than relying on generated explanations alone.</p></article>
          </div>
          <div className="en-company-book">
            <strong>The proposed innovation: a method-governed system for professional marketing work</strong>
            <p><strong>Not another tool that simply generates marketing advice.</strong> Marketing Studio's innovation hypothesis is a domain-specific system that translates a business need into relevant professional work. It connects a marketing knowledge model with formalised operations and specialised methods, checks evidence before accepting results, and retains the grounds of company decisions so that changed assumptions can trigger targeted review. The intended outcome is to make professional marketing work more accessible to SMEs without requiring the owner to define every expert task in advance.</p>
            <p><strong>Important boundary:</strong> this is the proposed integrated mechanism. Its end-to-end implementation and comparative advantage have not yet been validated.</p>
            <div className="en-innovation-comparison" style={{display:"grid",gap:10,margin:"18px 0"}}>
              <div style={{background:"#fff",border:"1px solid #cbd8cd",padding:14}}><strong>Existing approaches</strong><p>MAPS Intelligence describes a marketing ontology and connected knowledge; Robotic Marketer offers a strategy-to-execution cycle. Professional workflows, company context and governance are not new in themselves.</p></div>
              <div className="en-innovation-contribution" style={{background:"#173e32",border:"1px solid #173e32",padding:"20px 18px",color:"#fff"}}><strong style={{color:"#fff"}}>Our proposed contribution</strong><p style={{color:"#e1ebe2"}}>Connect a formalised marketing domain with operation contracts, conditional method composition, evidence acceptance and selective revision. Reduce the need for prior expertise without simplifying professional work.</p></div>
              <div style={{background:"#fff",border:"1px solid #cbd8cd",padding:14}}><strong>What must be demonstrated</strong><p>Whether this combination provides a more appropriate professional result with less owner coordination and acceptable total cost. Comparative superiority has not been established.</p></div>
            </div>
            <p><b>Documented own work:</b> Marketing Map RC3, MASTER v1.5 and draft RC5 operation specifications, research acceptance rules and management methodologies. Established marketing methods, graph and workflow techniques and external AI models are enabling foundations, not inventions claimed by the project. AI assists intellectual operations; the owner retains responsibility for decisions.</p>
          </div>
          <div className="en-company-book" id="innovation-evidence">
            <div className="eyebrow">EVIDENCE FOR THE PROPOSED MECHANISMS</div>
            <h2>What has been documented and tested?</h2>
            <div className="en-mechanism-grid">
              <article style={{background:"#fff",border:"1px solid #cbd8cd",padding:16,borderRadius:6}}><small>DOCUMENTED METHOD · BOUNDED OFFLINE TEST</small><h3>Method-to-Evidence</h3><p>MASTER separates evidence acceptance from owner approval. In PILOT01 an explicitly unread critical source blocked unconditional acceptance in a forced ACCEPT test.</p><p><b>Limit:</b> this does not establish end-to-end research quality or validated adaptive routing.</p><a href="#research-evidence">Research evidence and limits →</a></article>
              <article style={{background:"#fff",border:"1px solid #cbd8cd",padding:16,borderRadius:6}}><small>BOUNDED RULE-BASED EXPERIMENT</small><h3>Decision Dependency &amp; Revision</h3><p>A hypothetical evidence change flagged 3 of 27 prepared fictional records, including the changed record itself; 24 were not flagged.</p><p><b>Limit:</b> this demonstrates selective flagging in a fixed example, not general accuracy or automatic strategy revision.</p><a href="#dependency-evidence">Experiment and limits →</a></article>
              <article style={{background:"#fff",border:"1px solid #cbd8cd",padding:16,borderRadius:6}}><small>DEMONSTRATION · UX HYPOTHESIS</small><h3>Progressive Professional Disclosure</h3><p>The prepared demo illustrates optional contextual learning about research questions, evidence, strategic choices and execution review. The broader design principle is simple interaction at entry and clear, actionable results at exit, without reducing professional depth. Material uncertainty and limitations remain visible; users can explore the underlying reasoning, evidence and methods as needed. Explanations should reflect recorded work, not generated justifications, and support independent judgement without requiring a separate course.</p><p><b>Limit:</b> independent usability and professional quality comparisons are still needed.</p><a href="#stage">Development and validation status →</a></article>
            </div>
            <p>These are separate pieces of evidence, not proof of an integrated system or comparative superiority. The proposed comparative evaluation will measure accepted result quality, evidence coverage, revision accuracy, human effort and full delivery cost against strong alternatives.</p>
            <p><a href="#research-collaboration">Evidence register and request for independent review →</a></p>
          </div>
          <div className="en-company-book"><strong>Why now? From AI assistance to professional work</strong><p>AI creates a technological opportunity to scale parts of intellectual professional work. The challenge is not simply generating more answers, but determining the appropriate work, governing its execution and checking its results against professional requirements.</p><strong>Research informing the proposed architecture</strong><p>The MSI marketing-AI taxonomy identifies workflow redesign and the assessment of AI quality and value as directions for further development (<a href="https://msi.org/working-paper/tracking-progress-of-ai-adoption-a-marketing-applications-taxonomy-and-scorecard/" target="_blank" rel="noopener noreferrer">Keller, Kotler &amp; Richey, 2026 ↗︎</a>). An INSEAD/HBS field experiment with 515 startups highlights the value of information about reorganising workflows around AI (<a href="https://sites.insead.edu/facultyresearch/research/doc.cfm?did=75343" target="_blank" rel="noopener noreferrer">Kim et al., 2026 working paper ↗︎</a>). ESOMAR's professional guidance stresses validation and documentation in AI-assisted research (<a href="https://preview.esomar.org/resources/publications/10-questions-to-consider-when-using-ai-in-the-research-process" target="_blank" rel="noopener noreferrer">ESOMAR, 2026 ↗︎</a>).</p><p>These sources inform the proposed architecture; they do not establish Marketing Studio's originality, compliance or effectiveness.</p></div>
          <div className="en-company-book" id="innovation-example">
            <div className="eyebrow">ILLUSTRATIVE PROFESSIONAL ROUTE</div>
            <h3 style={{margin:"8px 0 10px",fontSize:"clamp(19px, 2.2vw, 25px)"}}>One business question — a traceable chain of professional work</h3>
            <p><strong>Example:</strong> a technical B2B SME sees fewer qualified opportunities convert into orders. The system should not jump straight to “increase advertising”. It should determine what professional work is relevant to the actual uncertainty.</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:10,margin:"14px 0"}}>
              {[
                ["01","Define the business question","Where is conversion being lost, and what decision does the owner need to make?"],
                ["02","Determine relevant work","Check segment fit, buyer needs, value proposition, differentiation, price and sales process — only where relevant."],
                ["03","Select professional methods","For example: CRM funnel analysis, win/loss interviews, buyer research, competitor-offer comparison or unit economics."],
                ["04","Establish the evidence","Connect findings to sources, dates and context. Distinguish verified facts, hypotheses, contradictions and missing evidence."],
                ["05","Accept a bounded result","Present supported findings and decision options; keep unresolved questions visible rather than filling gaps with confident guesses."],
                ["06","Update and review","Record accepted company knowledge and flag only those existing decisions whose assumptions depend on changed evidence."]
              ].map(([number,title,detail])=><article key={number} style={{border:"1px solid #cbd8cd",background:"#fff",padding:14,borderRadius:6,minWidth:0}}>
                <small style={{fontWeight:800,letterSpacing:".08em",color:"#476555"}}>{number} · PROPOSED STEP</small>
                <h4 style={{margin:"7px 0",fontSize:"1rem",color:"#173e32"}}>{title}</h4>
                <p style={{margin:0,lineHeight:1.55}}>{detail}</p>
              </article>)}
            </div>
            <p><strong>What this illustrates:</strong> the proposed connection between business need, applicable professional operations, methods, evidence, accepted results, company state and decision review. It is an illustrative target route — not a completed customer case, a live autonomous workflow or proof of improved conversion.</p>
          </div>

          <div className="en-company-book" id="comparison-hypothesis">
            <div className="eyebrow">ALTERNATIVES · COMPARATIVE HYPOTHESIS</div>
            <h3 style={{margin:"8px 0 10px",fontSize:"clamp(19px, 2.2vw, 25px)"}}>The real test is against the ways SMEs can already get the work done</h3>
            <p>The strongest substitute may be an experienced marketing professional using a general-purpose AI assistant. Marketing Studio must be compared with this practical alternative — not merely with isolated software features.</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(230px,100%),1fr))",gap:10,margin:"14px 0"}}>
              <article style={{border:"1px solid #cbd8cd",background:"#fff",padding:14,borderRadius:6}}>
                <small>STRONGEST PRACTICAL SUBSTITUTE</small>
                <h4 style={{margin:"7px 0",fontSize:"1rem"}}>Experienced marketer + general-purpose AI</h4>
                <p style={{margin:0}}>Can combine professional judgement with flexible AI assistance. The comparison question is whether a formalised marketing domain, operation rules and evidence controls can make reliable work more accessible with less dependence on expert task-framing.</p>
              </article>
              <article style={{border:"1px solid #cbd8cd",background:"#fff",padding:14,borderRadius:6}}>
                <small>SPECIALIST TOOLS</small>
                <h4 style={{margin:"7px 0",fontSize:"1rem"}}>Research and competitive-intelligence platforms</h4>
                <p style={{margin:0}}>Can support defined research, information and monitoring tasks. The comparison question is how research findings are carried into a reusable professional decision process and company-specific knowledge.</p>
              </article>
              <article style={{border:"1px solid #cbd8cd",background:"#fff",padding:14,borderRadius:6}}>
                <small>MANAGEMENT SYSTEMS</small>
                <h4 style={{margin:"7px 0",fontSize:"1rem"}}>Marketing planning and execution platforms</h4>
                <p style={{margin:0}}>Can support planning, campaign execution, workflows and performance reporting. The comparison question is how the appropriate professional work and evidence requirements are determined before plans are produced.</p>
              </article>
              <article style={{border:"1px solid #cbd8cd",background:"#fff",padding:14,borderRadius:6}}>
                <small>STRUCTURED DECISION SUPPORT</small>
                <h4 style={{margin:"7px 0",fontSize:"1rem"}}>Innovation and decision-support systems</h4>
                <p style={{margin:0}}>Can provide structured methods, assessments, stage gates and decision records. The comparison question is how marketing-specific knowledge, specialised methods and company-state dependencies are connected.</p>
              </article>
            </div>
            <p><strong>Fair-comparison rule:</strong> these are comparison categories, not claims that any named provider lacks a capability. Public feature descriptions cannot establish absence. Functional overlap and differences must be checked through current documentation and hands-on tests.</p>
          </div>

          <div className="en-company-book" id="method-foundations">
            <div className="eyebrow">RESEARCH FOUNDATIONS · DESIGN RATIONALE</div>
            <h3 style={{margin:"8px 0 10px",fontSize:"clamp(19px, 2.2vw, 25px)"}}>The architecture draws on established research — and makes a specific integration hypothesis</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(260px,100%),1fr))",gap:10,margin:"14px 0"}}>
              <div style={{border:"1px solid #cbd8cd",background:"#fff",padding:13,borderRadius:6}}>
                <strong>Knowledge engineering</strong>
                <p style={{margin:"6px 0"}}>Schreiber et al. (2000), <em>Knowledge Engineering and Management: The CommonKADS Methodology</em>.</p>
                <small>Informs the separation of domain knowledge, task knowledge and inference knowledge — relevant to distinguishing Marketing Map, professional operations and task routes.</small>
              </div>
              <div style={{border:"1px solid #cbd8cd",background:"#fff",padding:13,borderRadius:6}}>
                <strong>Marketing decision support</strong>
                <p style={{margin:"6px 0"}}>van Bruggen &amp; Wierenga (2010), <em>Marketing Decision Making and Decision Support</em>.</p>
                <small>Informs human-centred decision support and the use of different modes of professional problem-solving rather than assuming full automation.</small>
              </div>
              <div style={{border:"1px solid #cbd8cd",background:"#fff",padding:13,borderRadius:6}}>
                <strong>Marketing planning and control</strong>
                <p style={{margin:"6px 0"}}>Alsem (2024), <em>Strategic Marketing Planning</em>; McDonald, Wilson &amp; Chaffey (2024), <em>Marketing Plans</em>, 9th ed.</p>
                <small>Informs the relationship between strategic choices, operational planning, implementation and review.</small>
              </div>
              <div style={{border:"1px solid #cbd8cd",background:"#fff",padding:13,borderRadius:6}}>
                <strong>Enterprise and platform architecture</strong>
                <p style={{margin:"6px 0"}}>Ross, Weill &amp; Robertson (2006), <em>Enterprise Architecture as Strategy</em>; Brinker (2016), <em>Hacking Marketing</em>.</p>
                <small>Informs the distinction between integration and standardisation, and the use of modular, connected capabilities rather than one monolithic workflow.</small>
              </div>
              <div style={{border:"1px solid #cbd8cd",background:"#fff",padding:13,borderRadius:6}}>
                <strong>Marketing capabilities</strong>
                <p style={{margin:"6px 0"}}>Moorman &amp; Day (2016), <em>Organizing for Marketing Excellence</em>.</p>
                <small>Informs the view of marketing as organisational capabilities, configuration and human capital — not only a collection of analytical tools.</small>
              </div>
            </div>
            <p>These works provide conceptual and methodological foundations. They do not prove that Marketing Studio's particular combination is original, technically complete or effective. The contribution must be assessed at the level of the integrated marketing-specific mechanism and its observed outcomes.</p>
          </div>

          <div className="en-company-book" id="validation-plan">
            <div className="eyebrow">VALIDATION PLAN · NOT YET COMPLETED</div>
            <h3 style={{margin:"8px 0 10px",fontSize:"clamp(19px, 2.2vw, 25px)"}}>How we will test whether the difference is material</h3>
            <p>The central hypothesis requires a fair comparison on the same real business problem, with the same source information and comparable time and resource limits.</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(210px,100%),1fr))",gap:10,margin:"14px 0"}}>
              <div style={{border:"1px solid #cbd8cd",padding:13,background:"#fff",borderRadius:6}}><strong>01 · Compare approaches</strong><p>Experienced marketer + general-purpose AI; relevant specialist tools; and the Marketing Studio prototype when the route is sufficiently integrated to test.</p></div>
              <div style={{border:"1px solid #cbd8cd",padding:13,background:"#fff",borderRadius:6}}><strong>02 · Independent assessment</strong><p>Have independent marketing professionals assess anonymised outputs against a pre-agreed rubric, without assuming which approach produced each result.</p></div>
              <div style={{border:"1px solid #cbd8cd",padding:13,background:"#fff",borderRadius:6}}><strong>03 · Measure the trade-offs</strong><p>Assess problem framing, method fit, evidence coverage, unsupported claims, decision quality, revision errors, owner effort, elapsed time and full delivery cost.</p></div>
            </div>
            <p><strong>Current status:</strong> this is a proposed evaluation design. Comparative results, independent validation, demonstrated willingness to pay and measured cost advantages are not yet established. The next empirical work should focus on a narrow initial use case in technical B2B SMEs, then test the route with real business needs and pilot users.</p>
          </div>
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
              <h3>Professional knowledge for understanding the company</h3>
              <p>
                A connected model of 13 marketing domains and 185 entities provides the professional foundation for understanding a company's markets, customers, products, value and positioning.
              </p>
              <div className="en-output"><strong>Output</strong><span>A professional framework for structuring the company's marketing knowledge in Marketing State.</span></div>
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
            <div className="sectionhead" style={{marginBottom:16}}><div className="eyebrow">METHODOLOGICAL &amp; TECHNOLOGICAL INNOVATION</div><h2>Professional knowledge governs professional work.</h2><p><strong>The proposed mechanism uses formalised professional knowledge to govern the determination, composition, execution, validation and revision of work.</strong> Our methodological development synthesises academic marketing knowledge and professional practice through specification and experimental refinement. Marketing Map defines concepts and relationships; MASTER specifies the general professional operations and their conditions. Specialised algorithms supply concrete methods for those operations. The proposed execution layer determines which methods are necessary, how they can be combined and which prerequisites must be satisfied in the context of each company, whose facts, evidence and decisions are maintained separately in Marketing State. This is intended to extend professional capabilities by integrating validated methods into a shared architecture rather than building isolated tools for every new task. Alongside academic knowledge and specialised professional methods, we are studying professional marketing cases and practical problem-solving experience to explore how they can enrich the methodology and support the resolution of complex business problems.</p></div>
            <div className="en-target-architecture" style={{display:"grid",gap:10,border:"1px solid #cbd8cd",padding:"clamp(14px,3vw,28px)",background:"#f7f8f3"}}>
              <style>{`@media print { .en-target-architecture { display:block !important; break-before:auto; page-break-before:auto; break-inside:avoid; page-break-inside:avoid; padding:7px !important; font-size:8pt; line-height:1.1; } .en-target-architecture > div {margin-bottom:2px !important;} .en-target-architecture div { padding:4px !important; } .en-target-architecture div[aria-hidden] { padding:0 !important; line-height:1; } .en-target-architecture p { font-size:inherit !important; line-height:1.25 !important; margin:3px 0 0 !important; } .en-target-architecture small { font-size:8pt; } .en-target-architecture .en-method-examples { padding:0 !important; gap:3px !important; } .en-method-examples span { padding:3px !important; font-size:8pt !important; } }`}</style>
              <div style={{textAlign:"center",padding:12,background:"#e5efe3",color:"#173e32"}}><strong>Simple entry · business question or self-assessment</strong><p style={{margin:"5px 0 0"}}>A question in ordinary business language can enter directly; self-assessment can help identify professional work areas and information gaps when the need is unclear.</p></div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:12}}>
                <div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>Marketing Map · domain knowledge</strong><p style={{margin:"6px 0 0"}}>Concepts, entities, relationships and applicable professional knowledge.</p></div>
                <div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>MASTER · professional methodology</strong><p style={{margin:"6px 0 0"}}>Operation contracts, dependencies, inputs, outputs, methods, evidence and acceptance rules.</p></div>
              </div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:12,alignItems:"stretch"}}>
                <div style={{background:"#173e32",color:"#fff",padding:16,gridColumn:"1 / -1"}}><strong style={{color:"#fff"}}>Proposed execution layer · determines the work</strong><p style={{color:"#e1ebe2",margin:"6px 0 0"}}>Use professional rules and company context to select only applicable operations, resolve prerequisites and compose methods. Check evidence; return, revise or stop when necessary. For example, a pricing question may require customer research and unit economics rather than a complete marketing strategy.</p></div>
                <div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>Specialised professional algorithms · supply the methods</strong><p style={{margin:"6px 0 0"}}>Methods connect to operation contracts through applicability conditions, inputs, outputs and evidence requirements. Specialised routes may combine operations, branch and return to earlier prerequisites.</p><div className="en-method-examples" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:5,marginTop:8}}>{["Market research","Competitive analysis","Segmentation","Customer research","Pricing","Positioning","Unit economics","Marketing audit","Growth planning","Performance evaluation"].map(method=><span key={method} style={{border:"1px solid #cbd8cd",background:"#edf4ed",padding:5,fontSize:".8rem",lineHeight:1.2}}>{method}</span>)}</div><div style={{border:"1px dashed #819b85",padding:6,marginTop:6,textAlign:"center",fontSize:".8rem"}}>+ Further methods, subject to validation</div><small style={{display:"block",marginTop:6}}>Illustrative method categories, not implemented modules. Method mapping and integration under development.</small></div><div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>Professional problem-solving experience</strong><p style={{margin:"6px 0 0"}}>Research into structured knowledge from professional cases to recognise decision situations, compare alternatives and identify evidence gaps. Previous answers cannot substitute for evidence about the company.</p><div className="en-method-examples" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:5,marginTop:8}}>{["Professional case studies","Practical marketing problems","Documented solutions","Professional assessment criteria"].map(item=><span key={item} style={{border:"1px solid #cbd8cd",background:"#edf4ed",padding:5,fontSize:".8rem",lineHeight:1.2}}>{item}</span>)}</div><small style={{display:"block",marginTop:6}}>Research in progress. Potential integration into professional methods and decision processes is being explored.</small></div>
              </div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div><div style={{border:"1px solid #a9c4b0",borderTop:"3px solid #659081",padding:12,background:"#fff",textAlign:"center"}}><strong>Method execution and evidence checks · Research Harness and other applicable methods</strong><p style={{margin:"5px 0 0",fontSize:".85rem"}}>AI can assist interpretation, research, analysis and synthesis across the workflow. Professional rules, software checks and human judgement govern acceptance as applicable.</p></div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{border:"2px solid #659081",padding:16,background:"#e5efe3",textAlign:"center"}}><strong>Marketing State · company-specific knowledge</strong><p style={{margin:"6px 0 0"}}>Facts, hypotheses, evidence, decisions and dependencies · reuse knowledge after checking relevance, currency and provenance · flag affected decisions for review.</p></div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{textAlign:"center",padding:12,background:"#fff",border:"1px solid #cbd8cd"}}><strong>Clear results · research · strategy · plan · budget · control</strong><p style={{margin:"6px 0 0"}}>Present findings, implications, material limitations and next steps in understandable business language. Keep the supporting professional reasoning, methods and evidence available for optional deeper review. New observations feed back into knowledge and decisions.</p></div>
              <div style={{border:"1px dashed #819b85",borderLeft:"4px solid #659081",background:"#edf4ed",padding:10,textAlign:"center",color:"#173e32",fontSize:".85rem"}}><strong>↺ Feedback to work determination and execution</strong><p style={{margin:"4px 0 0"}}>Marketing State supplies relevant, validated company context to the execution layer for the next question or revision.</p></div><small>Target functional architecture. Progressive Professional Disclosure is intended as a cross-cutting interaction principle, not a separate execution module. Routes may branch, run in parallel or return to missing prerequisites. Method integration, routing and integrated execution require validation. The role and integration of case-derived knowledge remain research questions.</small>
            </div>
          </div>
          <figure className="ms-master-route" aria-labelledby="ms-master-route-title" style={{margin:"24px 0",padding:"clamp(16px, 3vw, 28px)",border:"1px solid #cbd8cd",borderRadius:12,background:"#fff",minWidth:0}}>
            <style>{`
              .ms-master-route .ms-master-wide {display:block;width:100%;height:auto;}
              .ms-master-route .ms-master-narrow {display:none;}
              .ms-master-route .ms-route-step {border:1px solid #b6cdbb;background:#edf4ed;border-radius:7px;padding:12px;text-align:center;}
              .ms-master-route .ms-route-step small {display:block;margin-top:4px;color:#425f50;}
              .ms-master-route .ms-route-gate {text-align:center;margin:8px 0;color:#78501d;}
              .ms-master-route .ms-route-return {border-left:2px dashed #aa7735;padding:6px 10px;margin:6px 0 14px;color:#72501f;font-size:.88rem;}
              @media screen and (max-width: 680px) {
                .ms-master-route .ms-master-wide {display:none;}
                .ms-master-route .ms-master-narrow {display:block;}
              }
              @media print {
                .ms-master-route {break-inside:avoid;}
                .ms-master-route .ms-master-wide {display:block;}
                .ms-master-route .ms-master-narrow {display:none;}
              }
            `}</style>
            <div className="eyebrow">MASTER v1.5 · DOCUMENTED METHODOLOGY</div>
            <h3 id="ms-master-route-title" style={{margin:"8px 0 10px",fontSize:"clamp(19px, 2.2vw, 26px)"}}>A dependency graph, not a fixed sequence</h3>
            <p style={{margin:"0 0 14px",lineHeight:1.6}}>Example: a company wants to make a credible promise that distinguishes its offer from alternatives. Each operation has defined inputs, a method, an output, acceptance criteria and a next step or return point.</p>
            <svg className="ms-master-wide" viewBox="0 0 860 344" role="img" aria-labelledby="ms-master-svg-title ms-master-svg-desc">
              <title id="ms-master-svg-title">MASTER illustrative route with G1, G2 and G3 acceptance checks</title>
              <desc id="ms-master-svg-desc">Company, market, customer and competitor evidence informs the route. Product outcome and customer need are checked at G1 before use in the value and differentiation work. G2 checks significance and feasibility before the promise and proof work. G3 checks evidence before an offer and market test. Each gate has a pass path and a targeted return to the affected operation or evidence, shown as an example rather than a universal sequence.</desc>
              <defs>
                <marker id="ms-master-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#286e52"/></marker>
                <marker id="ms-master-return" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#a87532"/></marker>
              </defs>
              <g fontFamily="inherit">
                <text x="20" y="17" fontSize="11" fontWeight="700" letterSpacing="1.1" fill="#476555">RESEARCH INPUTS</text>
                {["Company","Market","Customers","Competitors"].map((label,i)=><g key={label}><rect x={20+i*210} y="27" width="190" height="34" rx="7" fill="#e8f0e9" stroke="#b6cdbb"/><text x={115+i*210} y="49" fontSize="13" fontWeight="600" textAnchor="middle" fill="#214b39">{label}</text><path d={`M ${115+i*210} 61 V 78`} fill="none" stroke="#719b83" strokeWidth="1.4" strokeDasharray="4 4"/></g>)}
                <path d="M115 78 H745 M145 78 V116 M430 78 V116 M715 78 V116" fill="none" stroke="#719b83" strokeWidth="1.4" strokeDasharray="4 4"/>
                <text x="20" y="105" fontSize="11" fontWeight="700" letterSpacing="1.1" fill="#476555">EXAMPLE OF CONTROLLED USE OF RESULTS</text>
                {[
                  ["Product / outcome + ICP / JTBD","Customer outcome and buying need","G1","Product–Job Fit"],
                  ["CVP / differentiation","Value and competing alternatives","G2","Significance & feasibility"],
                  ["USP / Proof Points","Promise and supporting evidence","G3","Evidence"]
                ].map(([label,sub,gate,check],i)=>{const x=145+i*285;return <g key={gate}>
                  <rect x={x-125} y="120" width="250" height="62" rx="8" fill="#e8f0e9" stroke="#8fb39b"/>
                  <text x={x} y="145" fontSize="13.5" fontWeight="700" textAnchor="middle" fill="#153c2d">{label}</text>
                  <text x={x} y="164" fontSize="11.5" textAnchor="middle" fill="#425f50">{sub}</text>
                  <path d={`M ${x} 182 V 194`} stroke="#286e52" strokeWidth="1.8" fill="none" markerEnd="url(#ms-master-arrow)"/>
                  <path d={`M ${x} 196 l38 22 -38 22 -38 -22 Z`} fill="#fff3dc" stroke="#b78a4b" strokeWidth="1.5"/>
                  <text x={x} y="222" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78501d">{gate}</text>
                  <text x={x} y="257" textAnchor="middle" fontSize="11.5" fill="#78501d">{check}</text>
                  <path d={`M ${x-38} 218 H ${x-94} V 183`} fill="none" stroke="#a87532" strokeWidth="1.7" strokeDasharray="5 4" markerEnd="url(#ms-master-return)"/>
                  <text x={x-67} y="209" textAnchor="middle" fontSize="10" fill="#78501d">NOT MET</text>
                </g>})}
                <path d="M183 218 H282 V151 H303" fill="none" stroke="#286e52" strokeWidth="2" markerEnd="url(#ms-master-arrow)"/>
                <text x="229" y="209" fontSize="10.5" fontWeight="700" fill="#286e52">PASS</text>
                <path d="M468 218 H567 V151 H588" fill="none" stroke="#286e52" strokeWidth="2" markerEnd="url(#ms-master-arrow)"/>
                <text x="514" y="209" fontSize="10.5" fontWeight="700" fill="#286e52">PASS</text>
                <path d="M753 218 H825 V277 H715 V282" fill="none" stroke="#286e52" strokeWidth="2" markerEnd="url(#ms-master-arrow)"/>
                <text x="774" y="209" fontSize="10.5" fontWeight="700" fill="#286e52">PASS</text>
                <rect x="590" y="286" width="250" height="36" rx="7" fill="#e8f0e9" stroke="#8fb39b"/>
                <text x="715" y="309" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#214b39">Offer and market test</text>
                <path d="M20 283 H47" stroke="#286e52" strokeWidth="2" markerEnd="url(#ms-master-arrow)"/><text x="55" y="287" fontSize="11.5" fill="#425f50">Accepted result may be used in subsequent work</text>
                <path d="M20 306 H47" stroke="#a87532" strokeWidth="1.7" strokeDasharray="5 4" markerEnd="url(#ms-master-return)"/><text x="55" y="310" fontSize="11.5" fill="#72501f">Return to the affected operation or evidence</text>
              </g>
            </svg>
            <div className="ms-master-narrow">
              <div className="ms-route-step"><strong>Research inputs</strong><small>Company · Market · Customers · Competitors</small></div>
              <div style={{textAlign:"center",color:"#286e52",padding:"6px 0"}} aria-hidden="true">↓</div>
              {[
                ["Product / outcome + ICP / JTBD","Customer outcome and buying need","G1 · Product–Job Fit","Review the product, customer need or supporting evidence."],
                ["CVP / differentiation","Value and competing alternatives","G2 · Significance and feasibility","Revisit the affected value or customer definition."],
                ["USP / Proof Points","Promise and supporting evidence","G3 · Evidence","Revisit the affected operation, qualify the claim or collect evidence."]
              ].map(([label,sub,gate,returnText])=><div key={gate}>
                <div className="ms-route-step"><strong>{label}</strong><small>{sub}</small></div>
                <div className="ms-route-gate"><strong>◇ {gate}</strong></div>
                <div className="ms-route-return"><strong>NOT MET ↶</strong> {returnText}</div>
                <div style={{textAlign:"center",color:"#286e52",padding:"4px 0 10px",fontSize:".82rem",fontWeight:700}}>PASS ↓</div>
              </div>)}
              <div className="ms-route-step"><strong>Offer and market test</strong></div>
            </div>
            <figcaption style={{fontSize:".85rem",color:"#425f50",lineHeight:1.6,marginTop:12}}>ICP: ideal customer profile · JTBD: job to be done · CVP: customer value proposition · USP: unique selling proposition. Simplified public extract from MASTER v1.5. Research may run in parallel or be repeated; the return point depends on the cause of the failed check. This illustrates documented methodological rules, not a completed client project or a validated autonomous execution engine.</figcaption>
          </figure>
          <div className="en-company-book en-execution-roles" style={{marginTop:22}}>
            <strong>Methodology, AI, software and human judgement</strong>
            <p>The professional domain model and operation rules are intended to guide AI independently of a particular language model. AI may assist interpretation, research, analysis, synthesis and comparison of alternatives; software coordinates structured state, dependencies and formal checks. People supply context and approve business decisions. This is a design objective; experimental AI integration currently concerns Research Harness.</p>
            <p><a href="#innovation-evidence">Review the three innovation mechanisms and their evidence →</a></p>
          </div>
        </div>
      </section>

      <section className="en-demo-banner" aria-label="Interactive product demonstration" style={{background:"#103c36",color:"#ffffff",padding:"clamp(24px, 4vw, 48px) 0",borderBottom:"4px solid #50cbb0"}}>
        <div className="wrap" style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"24px"}}>
          <div style={{flex:"1 1 380px",minWidth:0}}>
            <p style={{color:"#a6efdc",fontSize:"0.8rem",fontWeight:700,letterSpacing:"0.12em",margin:"0 0 10px"}}>MARKETING STUDIO · EXPLORE THE PRODUCT</p>
            <h2 style={{color:"#ffffff",fontSize:"clamp(1.8rem, 4vw, 3rem)",lineHeight:1.12,margin:"0 0 12px",fontWeight:750}}>Try the interactive product demo.</h2>
            <p style={{color:"#e3f2ef",fontSize:"1.05rem",lineHeight:1.5,margin:"0 0 8px"}}>Explore a sample company workspace, research, strategy, planning, budgeting and performance control.</p>
            <p style={{color:"#bde0d8",fontSize:"0.85rem",margin:0}}>English · No login required · Illustrative data and prepared research; live AI execution is not yet integrated.</p>
          </div>
          <a href="https://marketing-studio-product-demo.vercel.app/" target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"12px",flex:"1 1 250px",maxWidth:"420px",boxSizing:"border-box",background:"#d2fae9",color:"#103c36",textDecoration:"none",fontSize:"clamp(1.15rem, 2.2vw, 1.5rem)",fontWeight:800,textAlign:"center",padding:"24px 28px",borderRadius:"8px",lineHeight:1.25}}>LAUNCH INTERACTIVE DEMO <span aria-hidden="true">↗︎</span></a>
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
              The proposed management cycle connects four instruments. Strategy, annual planning and budgeting have documented methods and spreadsheet-based tools; management and control is still in development. Full software integration has not been validated.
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
          <div className="en-company-book"><strong>Connected management decisions</strong><p>A strategic choice informs initiatives; initiatives inform annual actions and their resource requirements; actual results can trigger a review of earlier decisions. The proposed data architecture is designed to preserve the identity and grounds of these decisions across the instruments. The demonstration includes limited structured handoffs, checks of saved input snapshots and a manual revision request. The complete integrated management system remains under development.</p></div>
          <figure className="en-company-book en-strategy-print" aria-labelledby="ms-strategy-example-title" style={{margin:"18px 0 0",padding:"clamp(14px, 2.5vw, 24px)",minWidth:0}}>
            <div className="eyebrow">STRATEGY CREATION TOOL v1.4.1 · DOCUMENTED METHOD</div>
            <h3 id="ms-strategy-example-title" style={{margin:"8px 0",fontSize:"clamp(19px, 2.2vw, 25px)"}}>From provisional decisions to an agreed strategy</h3>
            <p>Seven working blocks and eight professional checks. This extract shows why preliminary choices are not treated as final decisions.</p>
            <div className="en-strategy-flow" style={{display:"grid",gap:8,maxWidth:760,margin:"14px auto",textAlign:"center",fontSize:".92rem"}}>
              <div style={{padding:10,border:"1px solid #b6cdbb",background:"#edf4ed",borderRadius:7}}><strong>Business objective · Evidence · Assumptions</strong><div>Candidate choices: segment, value, advantage and growth</div></div>
              <div aria-hidden="true" style={{color:"#286e52"}}>↓</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:6}}>{["S-A","S-B","S-C"].map(label=><div key={label} style={{padding:"8px 3px",background:"#edf4ed",border:"1px solid #b6cdbb",borderRadius:6}}><strong>{label}</strong><div>Alternative</div></div>)}</div>
              <div aria-hidden="true" style={{color:"#286e52"}}>↓</div>
              <div style={{padding:10,background:"#fff5e5",border:"1px solid #b78a4b",borderRadius:7,color:"#78501d"}}><strong>◇ Common evaluation &amp; strategic choice</strong><div>Evidence, strategic coherence, economics, risks and feasibility; no automatic sum of scores</div></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(210px,100%),1fr))",gap:8}}>
                <div style={{border:"1px solid #b78a4b",borderRadius:6,padding:10,color:"#78501d"}}><strong>↶ Reconsider</strong><div>Revisit assumptions, provisional choices or alternatives if grounds are inadequate.</div></div>
                <div style={{border:"1px solid #8fb39b",borderRadius:6,padding:10,color:"#214b39"}}><strong>↓ Management choice</strong><div>Record rationale, rejected alternatives and explicit non-choices.</div></div>
              </div>
              <div style={{color:"#286e52",fontWeight:600}}>From the chosen strategy ↓</div>
              <div style={{padding:10,background:"#fff5e5",border:"1px solid #b78a4b",borderRadius:7,color:"#78501d"}}><strong>◇ Initiative Gate</strong><div>Fit, expected effect, resources, economics and evidence</div></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:6}}>
                { [["APPROVE","Continue","#214b39"],["HOLD","Resolve","#78501d"],["REJECT","Exclude","#973e36"]].map(([label,detail,color])=><div key={label} style={{border:"1px solid #cbd8cd",borderRadius:6,padding:"8px 3px",color}}><strong>{label}</strong><div>{detail}</div></div>) }
              </div>
              <div style={{color:"#286e52",fontWeight:600}}>Approved initiatives only ↓</div>
              <div style={{padding:10,border:"1px solid #b78a4b",borderRadius:7,background:"#fff5e5",color:"#78501d"}}><strong>◇ Portfolio economics · KPI chain · Assumption re-test</strong><div>Check critical assumptions and the grounds for the final strategy.</div></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(210px,100%),1fr))",gap:8}}><div style={{border:"1px solid #b78a4b",borderRadius:6,padding:10,color:"#78501d"}}><strong>NOT MET ↶</strong><div>Reconsider the affected choice; withhold handoff until resolved.</div></div><div style={{border:"1px solid #8fb39b",borderRadius:6,padding:10,color:"#214b39"}}><strong>PASS ↓</strong><div>Proceed to strategy summary and handoff.</div></div></div>
              <div style={{color:"#286e52",fontWeight:600}}>Accepted strategy only ↓</div>
              <div style={{padding:10,border:"1px solid #8fb39b",borderRadius:7,background:"#edf4ed"}}><strong>Strategy summary → Annual Plan</strong><div>Initiatives, KPIs, targets, timing and decision grounds</div></div>
            </div>
            <figcaption style={{fontSize:".85rem",color:"#425f50",lineHeight:1.6}}>Public visual extract from the documented v1.4.1 Final Candidate workbook. The method synthesises established strategic marketing frameworks; the diagram illustrates their organisation and checks, not a validated autonomous strategic decision engine. The interactive demonstration uses prepared company data and limited structured handoffs.</figcaption>
          </figure>
        </div>
      </section>

      <section className="startup-section en-evidence-section" id="progress">
        <div className="wrap">
          <div className="en-architecture-note"><strong>Product progress</strong><p><a href="#stage" style={{color:"inherit",textDecoration:"underline"}}>See the development status and research evidence →</a></p></div>
        </div>
      </section>

      <section className="startup-section en-evidence-section" id="research-evidence">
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
          <div className="en-company-book" style={{marginTop:18}}>
            <div className="eyebrow">RESEARCH HARNESS · TWO DISTINCT CHECKS</div>
            <h3 style={{margin:"8px 0 12px",fontSize:"clamp(19px, 2.2vw, 25px)"}}>When is research sufficient, and when may a result be accepted?</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(250px,100%),1fr))",gap:12}}>
              <div style={{padding:14,border:"1px solid #b78a4b",borderRadius:7,background:"#fffaf0",minWidth:0}}>
                <strong style={{color:"#78501d"}}>◇ STOP · documented research rule</strong>
                <p>Understand the business and decision boundary, search distinct competitive mechanisms, challenge omissions and test decision stability. Eleven documented criteria govern whether stopping is authorised.</p>
                <p><strong>Criteria met:</strong> stop with explicit limitations. <strong>Not met:</strong> address the affected evidence gap or report insufficiency. Finding more names alone does not determine whether research is complete.</p>
                <small>Production Harness v1.1 candidate; formal convergence validation incomplete.</small>
              </div>
              <div style={{padding:14,border:"1px solid #8fb39b",borderRadius:7,background:"#edf4ed",minWidth:0}}>
                <strong style={{color:"#214b39"}}>ACCEPT · observed offline test</strong>
                <p><strong>Test condition:</strong> a critical source was explicitly marked unread, while an ACCEPT result was forced in the test.</p>
                <p><strong>Observed result:</strong> the workflow blocked unconditional acceptance.</p>
                <small>PILOT01 source-reading implementation report. Bounded technical test, not validation of the complete research workflow or STOP mechanism.</small>
              </div>
            </div>
            <p style={{marginTop:12}}>The documented competitive business-research report template v10.0 carries significant findings into decision-oriented conclusions through shared evidence IDs, source dates, evidence status and explicit unknowns. The template and execution reports are available for independent review on request.</p>
          </div>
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
            <strong>Two distinct knowledge resources</strong><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:10,margin:"10px 0"}}><div style={{border:"1px solid #cbd8cd",background:"#fff",padding:12}}><strong>General professional knowledge</strong><p>Marketing Map, MASTER, specialised methods and candidate case-derived knowledge can be developed and validated for reuse across companies.</p></div><div style={{border:"1px solid #cbd8cd",background:"#fff",padding:12}}><strong>Company-specific knowledge</strong><p>Accepted findings, evidence and decisions accumulate in Marketing State and may support subsequent work after relevance, currency and provenance checks.</p></div></div><p>The intended cumulative value is less repeated work and better continuity of decisions; the net savings and quality effects remain to be tested. A customer can stop after any useful standalone result.</p><strong>The Marketing Book of the Company</strong>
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
            <article><span className="en-stage-mark">01</span><h3>Methodological foundations</h3><p>Marketing Map, MASTER, documented research protocols, strategy, annual planning and budget methodologies and spreadsheet-based instruments. A working web self-assessment prototype covers five business scenarios or a general review of 13 marketing areas. Its intended role is to help translate an owner's business concern into relevant professional work areas and identify further information needs. The prototype uses predefined routes rather than validated adaptive routing or automated evidence verification.</p><b className="en-stage-status en-status-documented">Developed / documented</b></article>
            <article><span className="en-stage-mark">02</span><h3>Research and analytical experiments</h3><p>Ten simulated cases tested the methodology. Manually guided research experiments using real company information revealed evidence gaps; these are distinct from the experimental AI runtime tests. A marketing practitioner provided documented feedback on a competitive-analysis reporting concept, including segmentation and comparability of product offers. This was formative professional feedback, not independent validation of the integrated system.</p><b className="en-stage-status en-status-tested">Developed / tested experimentally</b></article>
            <article><span className="en-stage-mark">03</span><h3>AI integration and runtime development</h3><p>An experimental Research Harness runtime connects model calls, agent orchestration, web search and source reading, with persistent research records and validation rules. Offline checks and a partial live company-research run have been completed; the live run stopped at a model-call timeout before final review. The next milestone is a complete, validated workflow connecting research, evidence checks and reusable company knowledge.</p><b className="en-stage-status en-status-tested">Experimental implementation / integration in progress</b></article>
            <article><span className="en-stage-mark">04</span><h3>Commercial validation</h3><p>Customer discovery, pilot testing, willingness-to-pay research and refinement of the business model with SMEs.</p><b className="en-stage-status en-status-pending">Next validation stage</b></article>
          </div>
          <div className="en-company-book"><strong>Research informs the design</strong><p>Manually guided competitive research exposed missed competitors, late discovery of relevant product records, differences between search paths and persistent errors. These observations motivate proposed coverage checks, adaptive search, evidence tracking and independent verification. They are diagnostic findings, not performance benchmarks for an autonomous product.</p></div><div className="en-company-book"><strong>Extending professional knowledge</strong><p>Research into specialised professional routes and case-derived knowledge is in progress. One strand explores candidate methods, recurring decision situations, alternatives and common errors to support work under MASTER rules. A separate strand, the Professional Benchmark, develops independent tasks and assessment criteria to test professional performance. Candidate methods require academic review, applicability checks and integration testing. Independent evaluation tasks and reference solutions are to be reserved for testing, separate from development materials; comparative performance remains unestablished.</p></div>
          <div className="en-company-book" id="dependency-evidence"><strong>A bounded technical demonstration</strong><p>In a prepared fictional company model containing 27 records, a rule-based dependency experiment flagged three records for review (including the changed record itself) after a hypothetical evidence change; the other 24 were not flagged in this test. This illustrates selective revision on a fixed example; it does not establish general accuracy, automatic strategy revision or a deployed decision engine. The management handoff demonstration and this dependency experiment are separate implementations; a complete automated revision workflow has not been validated.</p></div>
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
              The first commercial hypothesis is a bounded competitive research service for small technical and industrial B2B firms: identify relevant competitors, compare their offers against customer needs, and deliver a source-linked report with findings, limitations and decision implications. Validate this paid result before expanding to connected work and optional ongoing software access. The scaling hypothesis is that reusable professional operations, validated methods and accumulated company knowledge could reduce repeated specialist coordination while preserving required quality. The first service is intended to test whether that advantage survives the full cost of research, AI, software checks and human review. Pricing, demand, human effort and delivery costs still need validation. There are no paying software customers or confirmed pilots yet.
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
            <div style={{marginTop:24,marginBottom:24}}>
              <h3>My professional philosophy</h3>
              <p>I believe that the value of professional expertise lies not only in solving problems, but also in enabling others to develop the capacity to solve them independently.</p>
              <p>Throughout my career, I have sought to transform fragmented activities, knowledge and experience into coherent, understandable and sustainable management systems. A well-designed system should not depend on the permanent presence or authority of its creator. It should make professional knowledge accessible, decision-making transparent and continuous improvement possible.</p>
              <p>I see technology and methodology as instruments for strengthening human judgement, rather than replacing it. Marketing Studio is a continuation of this philosophy: an attempt to scale not only access to marketing expertise, but also the capacity to think, decide and act professionally.</p>
            </div>
            <div className="founder-name">Vladimir Shashkov <span>· Founder</span></div>
            <a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20SME%20pilot">Contact the founder →</a>
          </div>
        </div>
      </section>

      <section className="startup-section en-expert-section" id="research-collaboration" aria-labelledby="en-expert-title">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">INDEPENDENT REVIEW</div>
            <h2 id="en-expert-title">Independent expert assessment &amp; research collaboration</h2>
          </div>
          <div className="en-expert-content"><p>We invite innovation experts, researchers, industry professionals and entrepreneurship organisations to assess the proposed innovation's originality, significance and feasibility, and advise what evidence is needed for a fuller review. The focus is the domain model, operation specifications, determination and checking of professional work, and the connection of results with ongoing management.</p><p><strong>Evidence available for independent review on request</strong></p><p>A comprehensive innovation assessment dossier, covering the scientific and methodological foundations, comparative analysis, documented developments, experimental evidence and limitations, is available for independent expert review on request.</p><ul style={{paddingLeft:20,lineHeight:1.65}}><li><strong>Marketing Map RC3 and MASTER v1.5 / draft operation specifications</strong> — documented domain model, applicability, evidence and acceptance rules.</li><li><strong>Research Harness</strong> — experimental source-reading implementation report (PILOT01), source records, validation checks and limitations of partial live testing.</li><li><strong>Marketing Management System</strong> — documented strategy, annual planning and budget methods, spreadsheet instruments and interactive demonstration of limited structured handoffs.</li><li><strong>Decision Dependency &amp; Revision</strong> — prepared 27-record example, three records flagged including the changed record; a bounded test, not integrated validation.</li></ul><p>We are also assembling a corpus of professional marketing tasks and assessment criteria for comparative evaluation. Independent control tasks and reference solutions will be kept separate from materials used in development and execution. Comparative performance has not yet been established. We welcome recommendations on comparative tests and evidence needed for a fuller assessment, and opportunities for research and technical collaboration.</p><p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Research%20collaboration">Discuss research and expert collaboration →</a></p><p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Expert%20review%20materials">Request materials for expert review →</a></p></div>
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
              We seek collaboration with SME owners, marketers, researchers and technology partners. The next stage plans customer interviews and 3–5 pilot firms, subject to implementation and recruitment. Compare the same tasks against existing alternatives on accepted result quality, evidence coverage, revision accuracy, human effort and full delivery cost. Commercial validation will measure client acceptance, willingness to pay and repeat use. A separate proposed capability study would assess whether users can explain decisions, identify evidence gaps and handle comparable tasks with less assistance over time.
            </p>
          </div>
          <div className="en-pilot-grid">
            <article><span>01 / SMEs</span><h3>For business owners and managers</h3><p>Bring a real marketing or business question. Help assess whether the research and decision process is useful for your company.</p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20SME%20pilot">Discuss an SME pilot →</a></article>
            <article><span>02 / PROFESSIONALS</span><h3>For marketers and consultants</h3><p>Review the methodology, challenge the analytical logic and identify what would be needed for professional use.</p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Professional%20feedback">Share professional feedback →</a></article>
            <article><span>03 / PARTNERS</span><h3>For ecosystem and technology partners</h3><p>Explore collaboration around product development, access to SMEs, research and market validation.</p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Partnership">Explore collaboration →</a></article>
          </div>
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
