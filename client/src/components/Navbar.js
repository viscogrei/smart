import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TopBanner from "./TopBanner";

const Crest = () => (
  <svg className="chambers-crest" viewBox="0 0 64 64" role="img" aria-label="SG Chambers crest">
    <circle cx="32" cy="32" r="29" fill="none" stroke="#c59b27" strokeWidth="2" />
    <path d="M32 13v38M20 22h24M20 22l-7 12h14l-7-12zm24 0-7 12h14l-7-12zM13 34h14M37 34h14M20 34v8m24-8v8M16 42h8m16 0h8" fill="none" stroke="#c59b27" strokeWidth="2" strokeLinecap="round" />
    <text x="32" y="19" fill="#f8fafc" textAnchor="middle" fontSize="8" fontFamily="serif">SG</text>
  </svg>
);

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const goToPracticeAreas = () => {
    if (pathname === "/practice-areas") {
      scrollTo("practice");
      return;
    }

    navigate("/practice-areas");
  };
  const goToFeeEstimator = () => {
    if (pathname === "/fee-estimator") {
      scrollTo("estimator");
      return;
    }

    navigate("/fee-estimator");
  };
  const goToLitigationProtocol = () => {
    if (pathname === "/litigation-protocol") {
      scrollTo("litigation");
      return;
    }

    navigate("/litigation-protocol");
  };
  const goToCaseTrackRecord = () => {
    if (pathname === "/case-track-record") {
      scrollTo("track-record");
      return;
    }

    navigate("/case-track-record");
  };
  const goToConsultation = () => {
    if (pathname === "/contact") {
      scrollTo("consultation");
      return;
    }

    navigate("/contact");
  };
  const goToHome = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    navigate("/");
  };

  return (
    <header className="smart-header">
      <TopBanner />
      <nav className="navbar navbar-dark navbar-expand-lg">
        <div className="container-xxl px-3 px-lg-4">
          <button type="button" className="navbar-brand border-0 bg-transparent d-flex align-items-center" aria-label="Smart Green & Associates - Home" onClick={goToHome}>
            <Crest />
            <span className="brand-lockup">
              <strong>SMART GREEN &amp; ASSOCIATES</strong>
              <small>BARRISTERS &amp; SOLICITORS</small>
            </span>
          </button>
          <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#smart-nav" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="smart-nav">
            <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <button className={`nav-link${pathname === "/practice-areas" ? " nav-current" : ""}`} aria-current={pathname === "/practice-areas" ? "page" : undefined} onClick={goToPracticeAreas}>Practice Areas</button>
              <button className={`nav-link${pathname === "/fee-estimator" ? " nav-current" : ""}`} aria-current={pathname === "/fee-estimator" ? "page" : undefined} onClick={goToFeeEstimator}>CAC &amp; Fee Estimator</button>
              <button className={`nav-link${pathname === "/litigation-protocol" ? " nav-current" : ""}`} aria-current={pathname === "/litigation-protocol" ? "page" : undefined} onClick={goToLitigationProtocol}>Litigation Protocol</button>
              <button className={`nav-link${pathname === "/case-track-record" ? " nav-current" : ""}`} aria-current={pathname === "/case-track-record" ? "page" : undefined} onClick={goToCaseTrackRecord}>Case Track Record</button>
              <button className="consult-nav" onClick={goToConsultation}>Schedule Legal Consultation</button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
