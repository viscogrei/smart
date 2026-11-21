import React from "react";
import { Helmet } from "react-helmet";

const stages = [
  ["01", "Instructions, Jurisdiction & Merits", "Take instructions, identify parties and remedies, preserve evidence, check limitation periods and statutory preconditions, and assess subject-matter and territorial jurisdiction."],
  ["02", "Pre-Action Steps & Dispute Resolution", "Review applicable pre-action protocols and statutory notices, issue a demand where appropriate, and consider negotiation, mediation, or other suitable ADR before commencing proceedings."],
  ["03", "Commencement, Pleadings & Case Management", "Select the proper originating process under the applicable court rules, file and serve court processes, respond to pleadings, and address disclosure, witness statements, and case-management directions."],
  ["04", "Interlocutory Applications & Trial", "Prepare applications for interim relief where justified, present admissible evidence, examine and cross-examine witnesses, and make submissions in accordance with fair-hearing requirements."],
  ["05", "Decision, Costs & Enforcement", "Review the judgment and consequential orders, advise on compliance or available post-judgment remedies, and consider execution procedures permitted by law and the applicable rules."],
  ["06", "Appeals & Further Remedies", "Assess appealability, grounds, leave requirements, records, and statutory time limits; prepare and file an appeal in the appropriate appellate court where instructed."],
];

const constitutionalPrinciples = [
  ["Judicial power", "Section 6 of the Constitution of the Federal Republic of Nigeria 1999 (as amended) vests judicial powers in the courts established by the Constitution and law. The proper court and remedy depend on the subject matter, parties, and applicable legislation."],
  ["Fair hearing", "Section 36 protects fair hearing in the determination of civil rights and obligations and criminal charges. Depending on the case, this includes a hearing before an independent and impartial court, notice of the case to be met, and a reasonable opportunity to present or challenge evidence."],
  ["Presumption of innocence", "Section 36(5) presumes an accused person innocent until proved guilty, subject to the Constitution's stated qualifications. Criminal proceedings must follow the applicable evidence and criminal procedure laws."],
  ["Personal liberty", "Section 35 protects personal liberty, subject to constitutional exceptions and safeguards. Arrest, detention, bail, and access-to-counsel questions require prompt, fact-specific advice."],
  ["Fundamental-rights proceedings", "Section 46 provides a route to seek redress for an alleged Chapter IV violation. The Fundamental Rights (Enforcement Procedure) Rules 2009 govern the procedure; jurisdiction and the proper forum must be assessed for each application."],
];

const courtJurisdiction = [
  ["State High Court", "Section 272 generally gives a State High Court broad jurisdiction, subject to the Constitution and other laws. The nature of the claim, parties, and any exclusive statutory jurisdiction must still be checked."],
  ["Federal High Court", "Section 251 assigns specified federal subject-matter jurisdiction, including matters listed in that section. It is not a general court for every dispute involving a federal agency; the pleaded claim and statutory basis matter."],
  ["National Industrial Court", "Section 254C confers constitutionally specified jurisdiction over labour, employment, trade-union, and related matters. The exact reliefs and parties help determine whether the NICN is the proper forum."],
  ["Court of Appeal and Supreme Court", "The Court of Appeal's jurisdiction is principally set out in section 240 and other constitutional provisions. Section 233 sets out the Supreme Court's appellate jurisdiction and applicable routes; some appeals require leave or have special conditions."],
  ["Other courts and tribunals", "The Constitution and legislation establish or recognise other courts and adjudicative bodies, including Magistrates' Courts and specialised tribunals. Their jurisdiction and procedure depend on the governing statute and rules."],
];

const litigationChecklist = [
  "A dated chronology and the names and contact details of relevant parties and witnesses.",
  "Contracts, correspondence, notices, receipts, photographs, electronic records, and original documents where available.",
  "Any originating process, court order, charge, police document, statutory notice, or pre-action correspondence already received or issued.",
  "Key dates, including when the facts occurred and when any process was served; limitation periods and procedural deadlines may be strict.",
  "The outcome sought, any urgent risk, and relevant information that may assist the court in reaching a fair determination.",
];

const Info = () => (
    <>
      <Helmet><title>Nigerian Litigation Protocol | Smart Green & Associates</title></Helmet>
      <section id="litigation" className="litigation-section">
        <div className="container-xxl">
          <span className="section-kicker">Chambers Standards</span>
          <h2>Nigerian Litigation Protocol</h2>
          <p className="litigation-intro">A structured, case-specific approach to civil claims, criminal defence, employment disputes, land matters, and constitutional-rights applications in Nigeria. Court rules and statutory requirements vary by forum and case type.</p>
          <div className="litigation-grid">
            {stages.map(([number, title, copy]) => (
              <article key={number}><strong>{number}</strong><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
          <div className="jurisdiction-panel jurisdiction-panel-light">
            <span>Constitutional Principles Commonly Engaged</span>
            <div className="litigation-detail-grid">
              {constitutionalPrinciples.map(([title, copy]) => (
                <article key={title}><h3>{title}</h3><p>{copy}</p></article>
              ))}
            </div>
          </div>
          <div className="jurisdiction-panel jurisdiction-panel-light">
            <span>Forum and Subject-Matter Jurisdiction</span>
            <p className="jurisdiction-intro">Jurisdiction is determined by the Constitution, legislation, the parties, and the substance of the reliefs claimed. Filing in the wrong forum may affect the proceedings.</p>
            <div className="litigation-detail-grid">
              {courtJurisdiction.map(([title, copy]) => (
                <article key={title}><h3>{title}</h3><p>{copy}</p></article>
              ))}
            </div>
          </div>
          <div className="litigation-practice-grid">
            <article>
              <h3>Civil claims and procedure</h3>
              <p>Civil proceedings are governed by the applicable court's rules and relevant statutes. Depending on the case, the process may involve pre-action notices, originating processes, pleadings or affidavits, service, case management, disclosure, witness evidence, addresses, judgment, costs, and enforcement. Interim injunctions and other interlocutory relief require a proper legal and evidential basis.</p>
            </article>
            <article>
              <h3>Criminal defence and due process</h3>
              <p>Criminal procedure depends on the offence, the prosecuting authority, and the court with jurisdiction. A defence review may cover the charge, the law creating the offence, disclosure and evidence, bail, representation, trial rights, and appeal deadlines. The accused person's constitutional protections, including sections 35 and 36, must be considered alongside applicable criminal procedure legislation.</p>
            </article>
            <article>
              <h3>Evidence and preservation</h3>
              <p>Preserve original documents and electronic records, keep a reliable chronology, and avoid altering, deleting, or selectively circulating potential evidence. Admissibility, relevance, privilege, and the proper method of proving documents are determined by the Evidence Act and applicable procedural rules.</p>
            </article>
            <article>
              <h3>Settlement, judgment and enforcement</h3>
              <p>Negotiation or court-connected ADR may be appropriate at different stages, subject to client instructions and the nature of the dispute. A judgment does not itself guarantee recovery: enforcement requires the appropriate process, compliance with applicable rules, and consideration of any stay, appeal, or other legal restriction.</p>
            </article>
          </div>
          <div className="litigation-checklist">
            <h3>Preparing for an initial case assessment</h3>
            <ul>{litigationChecklist.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="jurisdiction-panel">
            <span>Constitutional and procedural reference points</span>
            <p>Constitution of the Federal Republic of Nigeria 1999 (as amended), including sections 6, 35, 36, 46, 240, 251, 254C, 272, and 233; the Evidence Act 2011 (as amended); applicable High Court, criminal procedure, and appellate rules; and the Fundamental Rights (Enforcement Procedure) Rules 2009, where relevant. The applicable provisions depend on the case.</p>
          </div>
          <p className="litigation-disclaimer">This overview is general information, not legal advice and not a prediction of outcome. Limitation periods, filing deadlines, pre-action requirements, and jurisdiction must be checked promptly against the facts and current law.</p>
        </div>
      </section>

    </>
);

export default Info;
