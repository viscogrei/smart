import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { useBrief } from "../App";

const estimatorData = {
  "CAC Business Name Registration": {
    days: "5–10 working days",
    fee: "₦75,000 – ₦150,000",
    capitalFees: {},
    scope: "Name search and reservation, preparation and submission of the registration application, review of the registration details, and delivery of the registration documents.",
    documents: ["Two proposed business names in order of preference", "Proprietor and partner details with valid identification / NIN", "Business activity and registered address", "Email address and active telephone number"],
  },
  "CAC Private Limited Company (LTD)": {
    days: "7–15 working days",
    fee: "₦250,000 – ₦450,000",
    capitalFees: {
      "₦1M": "₦250,000 – ₦450,000",
      "₦5M": "₦350,000 – ₦650,000",
      "₦10M+": "₦500,000 – ₦900,000",
    },
    scope: "Name reservation, incorporation documents and MEMART, share structure and allotment planning, director and shareholder particulars, filing coordination, and post-registration handover.",
    documents: ["Two proposed company names", "Director and shareholder details with valid identification / NIN", "Shareholding split and proposed share capital", "Company objects and business activity", "Registered office address and contact details"],
  },
  "CAC Incorporated Trustees": {
    days: "4–8 weeks, subject to statutory publication",
    fee: "₦500,000 – ₦900,000",
    capitalFees: {},
    scope: "Name screening, constitution drafting or review, trustee and governing-body documentation, application preparation, statutory publication coordination, and filing follow-up.",
    documents: ["Two proposed names and a clear statement of the organisation's aims", "Trustees' identification, NIN, photographs, and contact details", "Draft constitution and governing-body resolutions", "Registered address and details of the organisation's activities", "Required declarations and publication information"],
  },
  "CAC Annual Returns Filing": {
    days: "5–10 working days after complete records are received",
    fee: "₦100,000 – ₦250,000",
    capitalFees: {},
    scope: "Review of the entity's filing status and available records, preparation and submission of annual returns, follow-up on filing queries, and delivery of filing evidence.",
    documents: ["CAC registration number and latest status report", "Financial statements or required annual-return information", "Current director, shareholder, trustee, or member details", "Previous annual-return filings and outstanding notices"],
  },
  "CAC Post-Incorporation Changes": {
    days: "7–20 working days, depending on the filing",
    fee: "₦150,000 – ₦450,000",
    capitalFees: {},
    scope: "Advice on the required approvals, preparation of resolutions and supporting documents, filing of agreed changes, query follow-up, and updated CAC evidence.",
    documents: ["CAC registration number and current status report", "Description of the proposed change and effective date", "Board, member, or trustee resolutions as applicable", "Current and proposed particulars with valid identification", "Relevant company records and prior filing evidence"],
  },
  "Corporate Secretarial & Compliance Retainer": {
    days: "Annual engagement; onboarding in 5–10 working days",
    fee: "₦600,000 – ₦1,800,000 per year",
    capitalFees: {},
    scope: "Agreed annual compliance calendar, reminders for statutory obligations, meeting and resolution support, register maintenance, routine filing coordination, and periodic governance check-ins.",
    documents: ["CAC registration documents and latest status report", "Current directors, shareholders, or trustees register", "Existing statutory books and minute books", "Prior filings, compliance calendar, and open action items"],
  },
  "Corporate Governance & Compliance Review": {
    days: "10–20 working days after records are received",
    fee: "₦350,000 – ₦900,000",
    capitalFees: {},
    scope: "Review of corporate records, approval controls, statutory registers, meeting records, filing status, and identified governance gaps, with a prioritised written action plan.",
    documents: ["CAC documents, status report, and filing history", "Articles or constitution and relevant internal policies", "Board and members' minutes and resolutions", "Registers, contracts, and compliance records", "Details of known notices, disputes, or outstanding obligations"],
  },
  "Commercial Contract Drafting & Review": {
    days: "5–15 working days, depending on complexity",
    fee: "₦250,000 – ₦750,000",
    capitalFees: {},
    scope: "Review of the transaction and commercial risks, drafting or revision of the agreed contract, negotiation points, and execution checklist.",
    documents: ["Transaction summary and desired commercial terms", "Counterparty details and proposed responsibilities", "Existing draft, quotation, or related correspondence", "Timelines, payment terms, and supporting documents"],
  },
  "Court Litigation / Legal Retainer Brief": {
    days: "Initial assessment: 2–5 working days",
    fee: "From ₦350,000; quoted after review",
    capitalFees: {},
    scope: "Initial review of the dispute and available evidence, advice on immediate steps and risks, and a written fee proposal for any further representation.",
    documents: ["Demand letter or court process, if any", "Contracts, title records, or relevant correspondence", "Witness details and available evidence", "Chronology of events and key dates", "Jurisdiction and limitation-period information"],
  },
};

const practiceGuidance = [
  {
    title: "Keep CAC records current",
    points: ["File annual returns by the applicable deadline and resolve outstanding filings.", "Notify CAC of relevant changes to directors, shareholders, trustees, registered address, share capital, or constitutional documents.", "Keep current CAC status reports and retain filing acknowledgements and certificates."],
  },
  {
    title: "Maintain sound governance",
    points: ["Use the company's constitution and documented delegations to guide decision-making.", "Record board and members' meetings, written resolutions, conflicts of interest, and material approvals.", "Separate company funds from personal funds and maintain clear approval and payment controls."],
  },
  {
    title: "Protect statutory registers",
    points: ["Maintain accurate registers of members, directors, persons with significant control, and other required particulars.", "Keep share allotment and transfer records consistent with company resolutions and CAC filings.", "Store minute books, registers, constitutional documents, and key contracts securely and accessibly."],
  },
  {
    title: "Plan tax and regulatory compliance",
    points: ["Confirm applicable tax registrations, returns, and payment obligations with a qualified tax adviser.", "Identify sector-specific licences, permits, data-protection, employment, and reporting requirements.", "Use a compliance calendar with an accountable owner, due dates, and evidence of completion."],
  },
  {
    title: "Use clear commercial documents",
    points: ["Document ownership, scope, deliverables, payment, timelines, termination, and dispute resolution in writing.", "Use appropriate employment, contractor, supplier, confidentiality, and service agreements.", "Review significant transactions and related-party arrangements before commitments are made."],
  },
  {
    title: "Escalate issues early",
    points: ["Review CAC notices and filing queries promptly and preserve relevant correspondence.", "Seek advice before changing ownership, restructuring, issuing shares, or responding to a dispute.", "Arrange a periodic records review to identify missed filings, governance gaps, and corrective steps."],
  },
];

const FeeEstimator = () => {
  const [service, setService] = useState("CAC Private Limited Company (LTD)");
  const [shareCapital, setShareCapital] = useState("₦1M");
  const { setBriefSelection } = useBrief();
  const output = estimatorData[service];
  const fee = output.capitalFees[shareCapital] || output.fee;

  const proceed = () => {
    const ltdCapital = service.includes("LTD") ? ` • Share capital tier: ${shareCapital}` : "";
    setBriefSelection({
      track: service.includes("Court") ? "Court Litigation" : "CAC & Corporate",
      matter: `${service}${ltdCapital}`,
      estimate: `${output.days} | Professional fee: ${fee} | Statutory disbursements: separately assessed`,
    });
    document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Helmet><title>CAC &amp; Corporate Affairs Fee Estimator | Smart Green &amp; Associates</title></Helmet>
      <section id="estimator" className="estimator-section">
        <div className="container-xxl">
          <span className="section-kicker">Chambers Fee Desk</span>
          <h2>CAC &amp; Corporate Affairs Services</h2>
          <p className="estimator-lead">Choose a service to see its typical scope, preparation checklist, indicative professional fee, and estimated timeline.</p>
          <div className="estimator-layout">
            <div className="estimator-controls">
              <label htmlFor="service-track">Service Track</label>
              <select id="service-track" value={service} onChange={(event) => setService(event.target.value)}>
                {Object.keys(estimatorData).map((item) => <option key={item}>{item}</option>)}
              </select>

              {service.includes("LTD") && (
                <div className="capital-tier">
                  <label>Share Capital Tier</label>
                  <div>{["₦1M", "₦5M", "₦10M+"].map((tier) => (
                    <button type="button" key={tier} className={shareCapital === tier ? "active" : ""} aria-pressed={shareCapital === tier} onClick={() => setShareCapital(tier)}>{tier}</button>
                  ))}</div>
                </div>
              )}

              <button className="gold-button w-100" type="button" onClick={proceed}>Proceed to Brief Counsel with This Estimate</button>
            </div>

            <div className="estimator-output">
              <div className="estimator-stat">
                <span>Indicative Completion Time</span>
                <strong className="mono">{output.days}</strong>
              </div>
              <div className="estimator-stat">
                <span>Professional Fee Estimate</span>
                <strong className="mono">{fee}</strong>
              </div>
              <div className="document-checklist">
                <span>What the Service Covers</span>
                <p>{output.scope}</p>
              </div>
              <div className="document-checklist">
                <span>Initial Client Document Checklist</span>
                <ul>{output.documents.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          </div>
          <aside className="fee-disclaimer">
            <strong>How to read these estimates</strong>
            <p>These are indicative professional-fee ranges in Nigerian naira, not a CAC quotation. CAC filing fees, stamp duties, name reservation, statutory publication, taxes where applicable, courier, and other third-party costs are separate disbursements and will be confirmed from current official assessments before work begins. Final professional fees depend on the entity, share capital, urgency, record condition, and scope agreed in writing. No filing outcome or processing time is guaranteed.</p>
          </aside>
        </div>
      </section>

      <section className="corporate-guidance">
        <div className="container-xxl">
          <span className="section-kicker">Practical Governance</span>
          <h2>Good Corporate Affairs Practice</h2>
          <p className="corporate-guidance-lead">A healthy company does more than register with CAC. It keeps reliable records, meets applicable obligations, and makes decisions through transparent, documented processes.</p>
          <div className="corporate-guidance-grid">
            {practiceGuidance.map(({ title, points }) => (
              <article className="corporate-guidance-card" key={title}>
                <h3>{title}</h3>
                <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="corporate-guidance-note">Requirements vary with an entity's structure, activities, and applicable law. This guide is general information, not a substitute for advice on a particular company or filing.</p>
        </div>
      </section>
    </>
  );
};

export default FeeEstimator;
