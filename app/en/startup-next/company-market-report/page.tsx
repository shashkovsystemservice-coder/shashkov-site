import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company & Market Report | Marketing Studio – Sample Report",
  description: "Illustrative client-facing structure for competitive business research, market insight and evidence-based management conclusions.",
  robots: { index: false, follow: false },
};

const chapters = [
  {
    "n": "01",
    "title": "Markets, customers & competitive landscape",
    "question": "Who buys from this company, what do they need, and which other options do they consider?",
    "fields": [
      "Market boundaries, geography, size and trends (where available)",
      "Customer groups, buying situations and decision criteria",
      "Competitor and substitute landscape"
    ],
    "output": "Identify the customer groups, their needs, the market context and the alternatives they can choose.",
    "benefit": "Recognise the business situations that matter most to your customers or to the company before a meeting; identify which markets are worth investigating."
  },
  {
    "n": "02",
    "title": "Company & business model",
    "question": "What kind of business are you dealing with, and how does it make money?",
    "fields": [
      "Role in the value chain, ownership and business structure",
      "Revenue model, key activities and dependencies",
      "Capabilities, resources and operating footprint"
    ],
    "output": "Understand how the company operates, where its value comes from, its resources and the dependencies behind the business.",
    "benefit": "Prepare for a conversation with an owner, potential client or partner; assess where you could contribute and what risks you should clarify."
  },
  {
    "n": "03",
    "title": "Products, pricing & commercial offers",
    "question": "What exactly does the company offer, and how does it compare with other options?",
    "fields": [
      "Product and service portfolio and customer use cases",
      "Technical characteristics and comparable offers",
      "Prices, commercial terms, warranty and service conditions"
    ],
    "output": "See the products, technical and commercial terms, and comparable alternatives where evidence is available.",
    "benefit": "Understand what a buyer might choose and why; identify potential product, price or service advantages and questions to ask before a commercial decision."
  },
  {
    "n": "04",
    "title": "Sales, service & positioning",
    "question": "How does this company find, win and support customers?",
    "fields": [
      "Sales channels, geographic coverage and distribution",
      "Service, support and customer-facing processes",
      "Positioning, value proposition and market communication"
    ],
    "output": "Understand the sales channels, distribution, service, market positioning and communication.",
    "benefit": "Find potential routes to customers, assess whether a partnership makes sense, or identify gaps to explore in your own sales and service model."
  },
  {
    "n": "05",
    "title": "Actual customers, projects & procurement",
    "question": "Who actually uses these products or services, and what can you verify about their activity?",
    "fields": [
      "Documented customers, projects, tenders and contracts",
      "Publicly evidenced deliveries and references",
      "Relevant observable changes in activity"
    ],
    "output": "See documented customers, project references, procurement and commercial events, with the limits of the available evidence.",
    "benefit": "Distinguish actual activity from marketing claims; prepare relevant questions about potential customers, projects and sales opportunities."
  },
  {
    "n": "06",
    "title": "Competitive position, changes & opportunities",
    "question": "Where does this company win or lose against alternatives, and what might change that?",
    "fields": [
      "Evidence-backed strengths and weaknesses by buyer situation",
      "Market changes, opportunities, dependencies and risks",
      "Areas where accessible evidence does not support a conclusion"
    ],
    "output": "See a comparative assessment for specific buying situations, with strengths, risks, opportunities and uncertainties.",
    "benefit": "Identify where you could compete, cooperate or differentiate, and which assumptions need testing before investing time or money."
  },
  {
    "n": "07",
    "title": "Management conclusions & decisions",
    "question": "What can you do with all this information?",
    "fields": [
      "Most important findings and their implications",
      "Potential opportunities, risks and decision considerations",
      "Questions to investigate in a meeting or further research"
    ],
    "output": "Get the key findings, their business implications, and questions that remain open.",
    "benefit": "Enter your next meeting with a structured understanding of the business, ask better questions and make more informed decisions without having to organise the research yourself."
  }
];
const styles = ".scout-report{--ink:#193b32;--accent:#176d58;--muted:#5e756b;--line:#d9e3da;--paper:#fff;--bg:#f3f6f1;background:var(--bg);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;font-size:16px;line-height:1.55;min-height:100vh;overflow-wrap:anywhere}.scout-report *{box-sizing:border-box}.scout-report a{color:inherit;text-decoration:none}.scout-report h1,.scout-report h2,.scout-report h3,.scout-report p{margin:0;color:inherit}.scout-report .sr-shell{width:min(1160px, calc(100% - 48px));margin:auto}.sr-top{background:#143e34;color:white;padding:20px 0;border-bottom:1px solid #ffffff23}.sr-top .sr-shell{display:flex;justify-content:space-between;align-items:center;gap:16px}.sr-brand{display:flex;gap:12px;align-items:center;font-weight:800;letter-spacing:-.025em}.sr-mark{width:38px;height:38px;display:grid;place-items:center;border:1px solid #9cceba;border-radius:8px;font-size:14px;letter-spacing:.05em;color:#d7f4e5}.sr-toplink{font-size:13px;color:#c9e9dc!important}.sr-hero{background:linear-gradient(125deg,#143e34,#1d5948);color:white;padding:52px 0 60px}.sr-hero-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(240px,.6fr);gap:42px;align-items:end}.sr-label{display:inline-block;text-transform:uppercase;font-size:11px;letter-spacing:.15em;font-weight:750;color:#98d9bd}.sr-hero h1{font-size:clamp(2.5rem,6vw,4.75rem);line-height:1.03;letter-spacing:-.05em;font-weight:750;margin:14px 0}.sr-hero p{font-size:18px;max-width:720px;color:#dceee4;line-height:1.6}.sr-input-card{border:1px solid #ffffff36;border-radius:14px;padding:20px;background:#ffffff0d;min-width:0}.sr-input-card h3{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#a5e0c4;margin-bottom:14px}.sr-input-card dl{margin:0;display:grid;gap:12px}.sr-input-card dt{font-size:11px;text-transform:uppercase;color:#a6c5b8;letter-spacing:.09em}.sr-input-card dd{margin:3px 0 0;font-size:15px;color:white;font-weight:550}.sr-badge{display:inline-block;margin-top:20px;border-radius:100px;border:1px solid #ffffff42;padding:6px 12px;font-size:12px}.sr-layout{display:grid;grid-template-columns:240px minmax(0,1fr);gap:30px;padding:32px 0 52px;align-items:start}.sr-toc{position:sticky;top:20px;background:#e9f0e9;border:1px solid #d8e3d8;border-radius:12px;padding:18px}.sr-toc h2{font-size:12px;text-transform:uppercase;letter-spacing:.1em;margin-bottom:13px}.sr-toc a{padding:8px 0;display:block;font-size:13px;border-top:1px solid #d7e1d7;line-height:1.35}.sr-toc a:hover,.sr-toplink:hover{text-decoration:underline}.sr-content{display:grid;gap:18px;min-width:0}.sr-panel{background:var(--paper);border:1px solid var(--line);border-radius:13px;padding:26px;min-width:0;box-shadow:0 4px 12px #193b3207;scroll-margin-top:20px}.sr-panel h2{font-size:25px;letter-spacing:-.035em;line-height:1.2;margin-bottom:12px}.sr-panel h3{font-size:15px;letter-spacing:-.012em}.sr-kicker{font-size:11px;font-weight:750;letter-spacing:.13em;color:var(--accent);text-transform:uppercase;margin-bottom:7px}.sr-subtle{color:var(--muted);font-size:14px}.sr-brief-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:17px}.sr-brief-grid>div{background:#f4f7f2;border:1px solid var(--line);border-radius:8px;padding:14px}.sr-brief-grid p{font-size:13px;color:var(--muted);margin-top:5px}.sr-tablewrap{overflow-x:auto;margin:16px 0 4px;border:1px solid var(--line);border-radius:8px}.sr-table{border-collapse:collapse;width:100%;min-width:570px;font-size:13px;text-align:left}.sr-table th{background:#e8f1e9;color:#254e3f;padding:12px;font-weight:700}.sr-table td{padding:12px;border-top:1px solid var(--line);color:#536e61;vertical-align:top}.sr-table tbody td:first-child{font-weight:650;color:var(--ink)}.sr-chapter{display:grid;grid-template-columns:46px minmax(0,1fr);gap:16px}.sr-number{color:#24765c;background:#e7f2e9;border-radius:8px;width:44px;height:44px;display:grid;place-items:center;font-weight:800;font-size:17px}.sr-question{color:#4b665a;font-weight:600;margin:5px 0 13px!important}.sr-fields{margin:0 0 14px;padding:0 0 0 20px;color:#355a4a;display:grid;gap:4px;font-size:14px}.sr-output{background:#f1f6f0;border-left:3px solid #338365;padding:12px;color:#2f5646;font-size:14px}.sr-output strong{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.11em;margin-bottom:3px;color:#25755c}.sr-footer{padding:24px 0;background:#e5eee5;color:#3d5a4f;font-size:13px}.sr-footer .sr-shell{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.sr-footer a{text-decoration:underline}.sr-mobile-section-list{display:none}.sr-evidence-list{padding-left:20px;display:grid;gap:7px;margin:10px 0;color:#355a4a}.sr-note{margin-top:15px!important;border-left:3px solid #c99b4f;background:#faf5e9;padding:12px;font-size:13px;color:#5b563f!important}@media(max-width:820px){.scout-report .sr-shell{width:calc(100% - 32px)}.sr-hero{padding:34px 0 36px}.sr-hero-grid{grid-template-columns:1fr;gap:20px}.sr-hero p{font-size:16px}.sr-layout{grid-template-columns:1fr;gap:16px;padding:20px 0 35px}.sr-toc{position:static;display:none}.sr-panel{padding:19px}.sr-panel h2{font-size:22px}.sr-brief-grid{grid-template-columns:1fr}.sr-chapter{grid-template-columns:35px minmax(0,1fr);gap:10px}.sr-number{width:35px;height:35px;font-size:14px}.sr-toplink{font-size:12px}.sr-brand{font-size:14px}.sr-mark{width:32px;height:32px}.sr-mobile-section-list{display:block;margin-top:15px}.sr-mobile-section-list summary{font-weight:700}.sr-mobile-section-list a{display:block;padding:5px 0;font-size:13px}.sr-table{min-width:480px}}@media print{.scout-report{background:white;font-size:12px}.sr-toc,.sr-mobile-section-list,.sr-toplink{display:none}.sr-layout{display:block;padding:0}.sr-panel{margin:12px 0;box-shadow:none;break-inside:avoid}.sr-hero{padding:24px 0}.scout-report .sr-shell{width:100%}}";
const benefitStyles = ".sr-benefit{margin-top:10px;border:1px solid #c8dfd0;background:#e6f2e9;border-radius:8px;padding:13px;color:#234c3c;font-size:14px;line-height:1.55}.sr-benefit strong{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#176d58;margin-bottom:5px;font-weight:750}";
const nav = [{id:"brief",label:"Executive briefing"},{id:"snapshot",label:"Market & company at a glance"},...chapters.map(c=>({id:"section-"+c.n,label:c.n+"  "+c.title})),{id:"evidence",label:"Evidence & limitations"}];

export default function CompanyMarketReportSamplePage() {
  return (
    <main className="scout-report" lang="en">
      <style>{styles + benefitStyles}</style>
      <header className="sr-top"><div className="sr-shell"><a className="sr-brand" href="/en/startup-next"><span className="sr-mark" aria-hidden="true">MS</span><span>Marketing Studio</span></a><a className="sr-toplink" href="/en/startup-next">Back to the project →</a></div></header>
      <section className="sr-hero"><div className="sr-shell sr-hero-grid"><div><span className="sr-label">Competitive business research</span><h1>Company & Market Report</h1><p>Have an important meeting, a potential customer, a competitor or a partner you know little about? Start with a company name and its website. See what a structured research report is designed to help you understand and how you can use it.</p><span className="sr-badge">Explore what each section can do for you · Report structure, no company data</span></div><aside className="sr-input-card"><h3>Research brief</h3><dl><div><dt>Company</dt><dd>[Company name]</dd></div><div><dt>Starting point</dt><dd>[Company website]</dd></div><div><dt>Optional</dt><dd>[Your specific business questions]</dd></div><div><dt>Report date</dt><dd>[Date and scope]</dd></div></dl></aside></div></section>
      <div className="sr-shell sr-layout">
        <aside className="sr-toc" aria-label="Report contents"><h2>Report contents</h2>{nav.map(item=><a key={item.id} href={"#"+item.id}>{item.label}</a>)}</aside>
        <div className="sr-content">
          <section className="sr-panel" id="brief"><div className="sr-kicker">Management overview</div><h2>Executive briefing</h2><p className="sr-subtle">If you have only a few minutes before a meeting, start here: understand the business, its competitive context and the questions worth asking. The detailed findings and sources follow.</p>
          <div className="sr-brief-grid">{[
            ["Overall assessment","[What the company does, how it creates value, and what its market position means.]"],
            ["Key conclusions","[Three to five significant findings, with supporting evidence.]"],
            ["Opportunities & risks","[Immediate implications and factors that may affect the assessment.]"],
            ["Questions to take into the meeting","[Information that cannot be established through public sources.]"]
          ].map(([a,b])=><div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div>
          <details className="sr-mobile-section-list"><summary>View report contents</summary>{nav.map(item=><a key={item.id} href={"#"+item.id}>{item.label}</a>)}</details></section>
          <section className="sr-panel" id="snapshot"><div className="sr-kicker">Quantitative snapshot</div><h2>Market & company at a glance</h2><p className="sr-subtle">See how the company compares with relevant alternatives on the indicators that matter to your decision. The applicable metrics depend on the company and research scope.</p><div className="sr-tablewrap" tabIndex={0} role="region" aria-label="Example comparison table"><table className="sr-table"><thead><tr><th>Indicator</th><th>Subject company</th><th>Competitor A</th><th>Competitor B</th></tr></thead><tbody>{["Revenue and change","Market coverage","Key product groups","Comparable offer / price","Documented customers or projects"].map(v=><tr key={v}><td>{v}</td><td>[Evidence]</td><td>[Evidence]</td><td>[Evidence]</td></tr>)}</tbody></table></div><p className="sr-subtle">Market size and trends are shown separately. Each available figure has a source, date, unit and scope.</p></section>
          {chapters.map(ch=><section className="sr-panel sr-chapter" key={ch.n} id={"section-"+ch.n}><div className="sr-number" aria-hidden="true">{ch.n}</div><div><h2>{ch.title}</h2><p className="sr-question">{ch.question}</p><ul className="sr-fields">{ch.fields.map(field=><li key={field}>{field}</li>)}</ul><div className="sr-output"><strong>What you will learn</strong>{ch.output}</div><div className="sr-benefit"><strong>How this helps you</strong>{ch.benefit}</div></div></section>)}
          <section className="sr-panel" id="evidence"><div className="sr-kicker">Supporting material</div><h2>Evidence & limitations</h2><ul className="sr-evidence-list"><li>References supporting findings, with source dates and relevance.</li><li>Competitor profiles, comparable offers and documented market events.</li><li>Unresolved information, conflicting evidence and questions for further verification.</li></ul><p className="sr-note">This is an illustrative template, not a completed study or a live research demo. Reports use legally accessible public information. Confidential internal company information and findings requiring direct conversations remain outside the public-source report unless separately provided or verified.</p></section>
        </div>
      </div>
      <footer className="sr-footer"><div className="sr-shell"><span>Marketing Studio · Company & Market Report — Client report sample</span><a href="/en/startup-next">Explore the Marketing Studio project</a></div></footer>
    </main>
  );
}