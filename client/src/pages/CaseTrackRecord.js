import React, { useState } from "react";
import { Helmet } from "react-helmet";

const cases = [
  ["Court Litigation", "Commercial Breach & Debt Recovery", "Lagos State High Court", "Recovered ₦48.5M via summary judgment procedure."],
  ["CAC & Corporate", "Multi-Subsidiary LTD Incorporation & Structuring", "Abuja FCT • CAC CRP", "Completed 3 group entities with custom MEMART in 6 working days."],
  ["Court Litigation", "Declaration of Title & Perpetual Injunction", "Rivers State High Court, Port Harcourt", "Secured judgment and order of possession over disputed commercial acreage."],
  ["Court Litigation", "National Industrial Court Wrongful Dismissal Defense", "NICN Enugu Division", "Successfully defended corporate employer against multi-million Naira terminal claims."],
  ["CAC & Corporate", "Foundation Incorporated Trustees Registration", "Owerri, Imo State", "Full Part F registration, newspaper publications, and SCUML compliance advisory."],
  ["Court Litigation", "Fundamental Rights Enforcement & Bail", "Federal High Court, Lagos", "Secured unconditional release and compensatory order within 72 hours."],
];

const CaseTrackRecord = () => {
  const [filter, setFilter] = useState("All Briefs");
  const visibleCases = filter === "All Briefs" ? cases : cases.filter(([track]) => track === filter);

  return (
    <section id="track-record" className="track-section">
      <Helmet><title>Anonymized Case Track Record | Smart Green &amp; Associates</title></Helmet>
      <div className="container-xxl">
        <span className="section-kicker">Selected Matters</span>
        <h2>Anonymized Case Track Record</h2>
        <p className="case-track-intro">Selected corporate and litigation matters, with client identities omitted. Each matter turns on its own facts, evidence, applicable law, and court process; past results do not guarantee a similar outcome.</p>
        <div className="record-tabs" role="group" aria-label="Filter case track record">
          {["All Briefs", "CAC & Corporate", "Court Litigation"].map((tab) => (
            <button type="button" key={tab} className={filter === tab ? "active" : ""} aria-pressed={filter === tab} onClick={() => setFilter(tab)}>{tab}</button>
          ))}
        </div>
        <div className="record-grid">
          {visibleCases.map(([track, title, forum, result]) => (
            <article key={title}><span>{track}</span><h3>{title}</h3><b>{forum}</b><p>{result}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseTrackRecord;
