import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import emailjs from "@emailjs/browser";
import { useBrief } from "../App";

const states = ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara","FCT Abuja"];

const Contact = () => {
  const { briefSelection } = useBrief();
  const [form, setForm] = useState({ name: "", phone: "", email: "", state: "Lagos", track: "CAC & Corporate", matter: "", mode: "In-Person Chambers", preferredDate: "", preferredTime: "", summary: "" });
  const [slip, setSlip] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  useEffect(() => {
    if (briefSelection.track || briefSelection.matter) {
      setForm((current) => ({ ...current, track: briefSelection.track || current.track, matter: briefSelection.matter || current.matter }));
    }
  }, [briefSelection]);

  const documentChecklist = useMemo(() => {
    if (form.matter.toLowerCase().includes("ltd") || form.matter.toLowerCase().includes("business name")) return ["Valid ID / NIN", "Passport photographs", "Proposed names", "Director/shareholder details", "Registered address"];
    if (form.matter.toLowerCase().includes("trustee") || form.matter.toLowerCase().includes("foundation")) return ["Valid ID / NIN", "Passport photographs", "Trustees' declarations", "Draft Constitution", "Publication records"];
    if (form.track === "Court Litigation") return ["Court process or demand letter", "Contracts / title / police records", "Witness statement list", "Evidence chronology", "Limitation-period documents"];
    return ["Identity documents", "Corporate or transaction records", "Relevant correspondence", "Evidence chronology"];
  }, [form]);

  const update = (e) => setForm((current) => ({ ...current, [e.target.name]: e.target.value }));

  const generateSlip = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatusMessage("");

    try {
      const randomValues = new Uint32Array(1);
      window.crypto.getRandomValues(randomValues);
      const reference = `SG-${new Date().getFullYear()}-${randomValues[0].toString(36).toUpperCase()}`;
      const newSlip = {
        reference,
        generated: new Date().toLocaleString("en-NG"),
        ...form,
        checklist: documentChecklist,
        estimate: briefSelection.estimate,
      };
      setSlip(newSlip);

      const serviceID = process.env.REACT_APP_SERVICE_ID;
      const templateID = process.env.REACT_APP_TEMPLATE_ID;
      const publicKey = process.env.REACT_APP_USER_ID;
      if (!serviceID || !templateID || !publicKey) {
        setStatusMessage(`A draft was prepared on this device (reference ${reference}), but it was not sent because online submission is not configured. Copy the brief below and send it to the chambers using WhatsApp or email.`);
        return;
      }

      const message = [
        `Consultation request #${reference}`,
        `Name / Company: ${form.name}`,
        `Phone: ${form.phone}`,
        `Email: ${form.email}`,
        `State / Jurisdiction: ${form.state}`,
        `Practice Track: ${form.track}`,
        `Matter: ${form.matter}`,
        `Consultation Mode: ${form.mode}`,
        `Preferred Date: ${form.preferredDate || "Flexible / to be agreed"}`,
        `Preferred Time: ${form.preferredTime || "Flexible / to be agreed"}`,
        `Estimate: ${briefSelection.estimate || "To be assessed"}`,
        `Summary: ${form.summary}`,
      ].join("\n");

      await emailjs.send(
        serviceID,
        templateID,
        {
          name: form.name,
          email: form.email,
          reply_to: form.email,
          phone: form.phone,
          message,
          reference,
          state: form.state,
          track: form.track,
          matter: form.matter,
          mode: form.mode,
          preferred_date: form.preferredDate || "Flexible / to be agreed",
          preferred_time: form.preferredTime || "Flexible / to be agreed",
        },
        publicKey
      );

      setStatusMessage(`Your request was sent to the chambers. Keep reference ${reference}; the preferred time is not confirmed until the chambers replies.`);
    } catch {
      setStatusMessage("Your draft is available below, but we could not send it. Please try again or copy the brief and contact the chambers using the WhatsApp or email links.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const slipText = slip ? `SMART GREEN & ASSOCIATES — CHAMBERS BRIEF\nReference: #${slip.reference}\nName/Company: ${slip.name}\nPhone/WhatsApp: ${slip.phone}\nEmail: ${slip.email}\nJurisdiction: ${slip.state}\nPractice Track: ${slip.track}\nMatter: ${slip.matter}\nConsultation Mode: ${slip.mode}\nPreferred Date: ${slip.preferredDate || "Flexible / to be agreed"}\nPreferred Time: ${slip.preferredTime || "Flexible / to be agreed"}\nEstimate: ${slip.estimate || "To be assessed"}\nFacts: ${slip.summary}\nDocuments:\n- ${slip.checklist.join("\n- ")}` : "";

  const copySlip = async () => {
    try {
      await navigator.clipboard.writeText(slipText);
      setStatusMessage("The consultation brief was copied to your clipboard.");
    } catch {
      setStatusMessage("The brief could not be copied. You can select and copy its details manually.");
    }
  };
  const whatsappUrl = `https://wa.me/2349067589996?text=${encodeURIComponent(`Hello, I submitted consultation request ${slip ? `#${slip.reference}` : ""}. Please advise on the next steps.`)}`;

  return (
    <>
      <Helmet><title>Confidential Consultation | Smart Green & Associates</title></Helmet>
      <section id="consultation" className="consultation-section">
        <div className="container-xxl">
          <span className="section-kicker">Confidential Chambers Desk</span>
          <h2>Consultation &amp; Chambers Brief Slip</h2>
          <p className="consultation-intro">Share your contact details, the matter you need help with, and your preferred consultation date and time. The chambers will follow up to confirm availability and next steps.</p>
          <div className="consultation-layout">
            <form className="brief-form" onSubmit={generateSlip}>
              <div className="form-grid">
                <label>Full Name / Company Name<input name="name" autoComplete="name" maxLength="120" value={form.name} onChange={update} required /></label>
                <label>Phone / WhatsApp Number<input type="tel" name="phone" autoComplete="tel" maxLength="25" pattern="[+0-9() -]{7,25}" title="Enter a phone number using digits and optional +, spaces, parentheses, or hyphens." value={form.phone} onChange={update} required /></label>
                <label>Email Address<input type="email" name="email" autoComplete="email" maxLength="254" value={form.email} onChange={update} required /></label>
                <label>State / Jurisdiction<select name="state" value={form.state} onChange={update}>{states.map((state) => <option key={state}>{state}</option>)}</select></label>
                <label>Practice Track<select name="track" value={form.track} onChange={update}><option>CAC & Corporate</option><option>Court Litigation</option><option>Combined Corporate & Retainer</option></select></label>
                <label>Specific Legal Matter<input name="matter" maxLength="160" value={form.matter} onChange={update} placeholder="Select a service or describe the matter" required /></label>
                <label>Preferred Consultation Mode<select name="mode" value={form.mode} onChange={update}><option>In-Person Chambers</option><option>Zoom / Google Meet</option><option>Phone Call</option></select></label>
                <label>Preferred Date<input type="date" name="preferredDate" min={minDate} value={form.preferredDate} onChange={update} /></label>
                <label>Preferred Time<input type="time" name="preferredTime" value={form.preferredTime} onChange={update} /></label>
              </div>
              <label>Brief Summary of Facts<textarea name="summary" maxLength="2000" value={form.summary} onChange={update} rows="5" required /></label>
              <label className="privacy-consent"><input type="checkbox" name="consent" required /> I agree to send the contact details and summary above to the chambers to respond to this consultation request. I will not include passwords, financial account credentials, or information I am not ready to share electronically.</label>
              <button className="gold-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending Request..." : "Prepare Consultation Request"}</button>
              <p className="consultation-note">Submitting sends this request to the chambers by email; it does not reserve a time. Do not include privileged or highly sensitive details in this initial enquiry. A consultation is confirmed only after the chambers replies.</p>
              {statusMessage && <p className="submission-status" role="status" aria-live="polite">{statusMessage}</p>}
              <p className="consultation-contact-fallback">Need to contact the chambers directly? <a href="https://wa.me/2349067589996" target="_blank" rel="noopener noreferrer">WhatsApp</a> or <a href="mailto:smartgreen@gmail.com">email smartgreen@gmail.com</a>.</p>
            </form>

            <aside className="brief-slip">
              <div className="slip-head"><span>CHAMBERS BRIEF SLIP</span><strong>{slip ? `#${slip.reference}` : "#SG-LAW-2026-XXXX"}</strong></div>
              {slip ? (
                <div className="slip-body">
                  <dl><dt>Client</dt><dd>{slip.name}</dd><dt>Jurisdiction</dt><dd>{slip.state}</dd><dt>Practice Track</dt><dd>{slip.track}</dd><dt>Matter</dt><dd>{slip.matter}</dd><dt>Mode</dt><dd>{slip.mode}</dd><dt>Preferred date</dt><dd>{slip.preferredDate || "Flexible / to be agreed"}</dd><dt>Preferred time</dt><dd>{slip.preferredTime || "Flexible / to be agreed"}</dd></dl>
                  {slip.estimate && <div className="slip-estimate"><span>Preliminary Estimate</span><strong className="mono">{slip.estimate}</strong></div>}
                  <h3>Preliminary Document Checklist</h3>
                  <ul>{slip.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
                  <div className="slip-actions"><button type="button" onClick={copySlip}>Copy Slip</button><button type="button" onClick={() => window.print()}>Print / Save PDF</button><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Send via WhatsApp</a></div>
                </div>
              ) : (
                <div className="slip-empty"><div className="mini-seal">SG</div><p>Complete the brief form to generate a confidential, print-ready chambers reference slip.</p></div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
