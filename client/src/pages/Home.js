import React from "react";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <main id="top" className="smart-home">
    <Helmet>
      <title>Smart Green &amp; Associates | Barristers &amp; Solicitors</title>
      <meta name="description" content="Authoritative Nigerian legal counsel for CAC registration, corporate compliance, and courtroom advocacy." />
    </Helmet>

    <section className="sg-hero">
      <div className="sg-hero-grid container-xxl">
        <div className="sg-hero-copy">
          <div className="credentials-pill">Barrister &amp; Solicitor of the Supreme Court of Nigeria • CAC Accredited Agent</div>
          <h1>Authoritative Legal Counsel, Seamless CAC Registration &amp; Fearless Courtroom Advocacy.</h1>
          <p>Smart Green, Esq. and Smart Green &amp; Associates provide dual-strength Nigerian legal representation—handling end-to-end Corporate Affairs Commission registrations under CAMA 2020 alongside high-stakes civil, commercial, land, and criminal litigation across Nigerian courts.</p>
          <div className="hero-actions">
            <button className="gold-button" onClick={() => navigate("/contact")}>Schedule Legal Consultation</button>
            <button className="outline-button" onClick={() => navigate("/practice-areas")}>Explore Practice Areas</button>
          </div>
        </div>
        <div className="hero-seal" aria-label="Scales of Justice and Nigerian Bar Seal">
          <svg viewBox="0 0 360 360" role="img">
            <circle cx="180" cy="180" r="156" fill="none" stroke="#c59b27" strokeWidth="3" />
            <circle cx="180" cy="180" r="137" fill="#080d1a" stroke="#c59b27" strokeWidth="1" strokeDasharray="5 7" />
            <path d="M180 66v205M98 104h164M98 104 72 174h52l-26-70zm164 0-26 70h52l-26-70zM72 174h52m112 0h52M98 174v17m164-17v17M86 191h76m36 0h76M180 271v20m-54 0h108" fill="none" stroke="#f8fafc" strokeWidth="5" strokeLinecap="round" />
            <text x="180" y="98" fill="#c59b27" textAnchor="middle" fontFamily="serif" fontSize="18">NIGERIAN BAR</text>
            <text x="180" y="310" fill="#c59b27" textAnchor="middle" fontFamily="serif" fontSize="18">CHAMBERS</text>
          </svg>
        </div>
      </div>
      <div className="metric-strip">
        <div><strong>100%</strong><span>CAMA 2020 &amp; CAC Portal Compliant</span></div>
        <div><strong>10</strong><span>Core Legal &amp; Litigation Practice Areas</span></div>
        <div><strong>NBA</strong><span>Active Nigerian Bar Association Standing</span></div>
      </div>
    </section>

    <section className="executive-intro container-xxl">
      <div><span className="section-kicker">The Chambers</span><h2>Corporate Precision.<br />Courtroom Resolve.</h2></div>
      <p>Smart Green &amp; Associates combines structured corporate advisory with decisive litigation strategy. Every brief is assessed for regulatory compliance, evidentiary strength, statutory limitation, jurisdiction, and execution.</p>
    </section>
    </main>
  );
};

export default Home;
