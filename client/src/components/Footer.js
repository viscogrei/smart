import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Footer = () => {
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
  const goToConsultation = () => {
    if (pathname === "/contact") {
      scrollTo("consultation");
      return;
    }

    navigate("/contact");
  };

  return (
    <footer className="smart-footer">
      <div className="container-xxl footer-grid">
        <div>
          <svg className="footer-crest" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="29" fill="none" stroke="#c59b27" strokeWidth="2" />
            <path d="M32 13v38M20 22h24M20 22l-7 12h14l-7-12zm24 0-7 12h14l-7-12zM13 34h14M37 34h14M20 34v8m24-8v8" fill="none" stroke="#c59b27" strokeWidth="2" />
            <text x="32" y="20" fill="#f8fafc" textAnchor="middle" fontSize="8">SG</text>
          </svg>
          <h2>Smart Green &amp; Associates</h2>
          <p>Barristers &amp; Solicitors</p>
        </div>
        <div><h3>Chambers</h3><p>Smart Green, Esq.<br />Barrister &amp; Solicitor of the Supreme Court of Nigeria<br />CAC Accredited Agent</p></div>
        <div><h3>Direct Contact</h3><a href="tel:+2349067589996">+234 9067589996</a><a href="mailto:smartgreen@gmail.com">smartgreen@gmail.com</a><a href="https://wa.me/2349067589996?text=Hello%20Smart%20Green%20%26%20Associates%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noopener noreferrer">WhatsApp Chambers</a></div>
        <div><h3>Navigation</h3><button onClick={goToPracticeAreas}>Practice Areas</button><button onClick={goToFeeEstimator}>CAC &amp; Fee Estimator</button><button onClick={goToConsultation}>Consultation Desk</button></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Smart Green &amp; Associates</span><span>Professional legal services • Nigeria</span></div>
    </footer>
  );
};

export default Footer;
