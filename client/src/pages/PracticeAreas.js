import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { useBrief } from "../App";

const services = [
  ["CAC & Corporate Compliance", "CAC Business Name & Company Incorporation (LTD / PLC)", "Companies and Allied Matters Act 2020 - CAC Company Registration Portal", ["Name availability search and reservation", "MEMART, share allotment, and incorporation", "Certificate of Incorporation, Status Report, and TIN"]],
  ["CAC & Corporate Compliance", "Incorporated Trustees", "Companies and Allied Matters Act 2020 - Federal Gazette publication", ["Name screening", "Constitution drafting", "Statutory publications and trustee declarations"]],
  ["CAC & Corporate Compliance", "Post-Incorporation Filings & Annual Returns", "Corporate Secretarial", ["Annual returns filing", "Director, shareholder & capital changes", "Address changes & Certified True Copies"]],
  ["CAC & Corporate Compliance", "Commercial Contracts, Joint Ventures & SLA Drafting", "Transactional Law", ["Shareholder & vendor agreements", "NDAs & employment contracts", "Regulatory risk reviews"]],
  ["Litigation & Courtroom Advocacy", "Real Estate Conveyancing & Title Perfection", "Land Use Act - Land Registry", ["Certificate of Occupancy and Governor's Consent searches", "Deeds of Assignment and Powers of Attorney", "Commercial and residential leases"]],
  ["Litigation & Courtroom Advocacy", "Civil & Commercial Litigation", "High Court - Court of Appeal", ["Court originating processes", "Debt recovery and judgment enforcement", "Appeal briefs"]],
  ["Litigation & Courtroom Advocacy", "Land & Property Dispute Resolution", "State High Court", ["Declaration of title", "Trespass injunctions", "Boundary and premises recovery actions"]],
  ["Litigation & Courtroom Advocacy", "Criminal Defense, Bail & Fundamental Rights", "Magistrate & High Courts", ["Police station representation", "Bail applications", "Criminal defense & Chapter IV enforcement"]],
  ["Litigation & Courtroom Advocacy", "Probate, Estates & Family Law", "Probate Registry - High Court", ["Wills and Letters of Administration", "Resealing of probate grants", "Matrimonial and child custody petitions"]],
  ["Litigation & Courtroom Advocacy", "Employment & Labor Law Advocacy", "National Industrial Court", ["Wrongful termination suits", "Terminal benefit claims", "Workplace audits & NICN representation"]],
];

const PracticeAreas = () => {
  const [filter, setFilter] = useState("All Legal Services");
  const { setBriefSelection } = useBrief();
  const visible = filter === "All Legal Services" ? services : services.filter(([track]) => track === filter);

  const briefCounsel = (name, track) => {
    setBriefSelection({ track: track.startsWith("CAC") ? "CAC & Corporate" : "Court Litigation", matter: name, estimate: "" });
    document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="practice" className="practice-section">
      <Helmet><title>Practice Areas | Smart Green & Associates</title></Helmet>
      <div className="container-xxl">
        <span className="section-kicker">Dual-Track Counsel</span>
        <h2>Legal Practice &amp; Job Description Matrix</h2>
        <div className="practice-tabs" role="tablist">
          {["All Legal Services", "CAC & Corporate Compliance", "Litigation & Courtroom Advocacy"].map((tab) => (
            <button key={tab} className={filter === tab ? "active" : ""} onClick={() => setFilter(tab)}>
              {tab} <span>{tab === "All Legal Services" ? "10" : "5"}</span>
            </button>
          ))}
        </div>
        <div className="practice-grid">
          {visible.map(([track, name, forum, deliverables]) => (
            <article className="practice-card" key={name}>
              <div className="practice-card-head"><span>{track}</span><b>01</b></div>
              <h3>{name}</h3>
              <div className="forum-tag">{forum}</div>
              <ul>{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
              <button onClick={() => briefCounsel(name, track)}>Brief Counsel on This <span aria-hidden="true">&rarr;</span></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
