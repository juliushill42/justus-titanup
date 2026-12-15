'use client';

import { useCallback, useState } from "react";
import { FileText, Copy, Download, CheckCircle, Gavel, Shield } from "lucide-react";

const DOCUMENT_TYPES = [
  { id: "incident", label: "Incident Record" },
  { id: "affidavit", label: "Affidavit Worksheet" },
  { id: "complaint", label: "Civil Rights Complaint Worksheet" },
  { id: "motion", label: "Motion Worksheet" },
  { id: "habeas", label: "Habeas Petition Worksheet" },
  { id: "injunction", label: "Injunction Worksheet" },
];

const CASE_TYPES = [
  "Police misconduct / excessive force",
  "Unlawful search and seizure",
  "False arrest / wrongful detention",
  "Miranda / custodial questioning",
  "Denial of counsel",
  "Due process",
  "First Amendment retaliation",
  "Racial discrimination / profiling",
  "Immigration detention",
  "Other / not yet classified",
];

const inputClass = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-teal-500/50";
const sectionClass = "rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5";

function Field({ label, children, hint }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-white/45">{label}</span>
      {children}
      {hint && <span className="text-[10px] leading-relaxed text-white/25">{hint}</span>}
    </label>
  );
}

function makePacket(form, caseId, createdAt) {
  const lines = [
    "JUSTUS AI — CASE WORKSPACE",
    "FACTUAL CASE PACKET — NOT A COURT-FILED DOCUMENT",
    "",
    `Case reference: ${caseId}`,
    `Created: ${createdAt}`,
    `Document format: ${DOCUMENT_TYPES.find(x => x.id === form.documentType)?.label || "Case record"}`,
    "",
    "1. PERSON AND JURISDICTION",
    `Name: ${form.name || "Not provided"}`,
    `Court / jurisdiction: ${form.jurisdiction || "Not specified"}`,
    `Case type: ${form.caseType || "Not classified"}`,
    "",
    "2. INCIDENT DETAILS",
    `Date: ${form.incidentDate || "Not provided"}`,
    `Time: ${form.incidentTime || "Not provided"}`,
    `Location: ${form.location || "Not provided"}`,
    `Agency / department: ${form.department || "Not provided"}`,
    `Officer / badge details: ${form.officer || "Not provided"}`,
    "",
    "3. STATEMENT OF FACTS",
    form.facts || "No facts entered.",
    "",
    "4. INJURIES, LOSSES, AND IMPACT",
    form.injuries || "Not provided.",
    "",
    "5. WITNESSES",
    form.witnesses || "Not provided.",
    "",
    "6. EVIDENCE INDEX (DESCRIPTIONS ONLY)",
    form.evidence || "No evidence items indexed.",
    "",
    "7. LEGAL ISSUES / AUTHORITIES TO VERIFY",
    form.legalIssues || "No legal issues or authorities supplied.",
    "",
    "8. RELIEF OR OUTCOME REQUESTED",
    form.relief || "Not provided.",
    "",
    "9. PREPARATION NOTES",
    form.notes || "None.",
    "",
    "IMPORTANT LIMITATIONS",
    "- This packet organizes information supplied by the user; it is not legal advice or legal research.",
    "- No statutes, cases, deadlines, court rules, or legal conclusions have been independently verified.",
    "- Verify jurisdiction, filing rules, limitation periods, and every legal authority with a qualified source before relying on or filing this material.",
    "- Evidence files are not uploaded or stored by this workspace. This packet contains descriptions only.",
    "",
    "END OF PACKET",
  ];
  return lines.join("\n");
}

export default function LegalBriefEngine() {
  const [form, setForm] = useState({
    documentType: "incident",
    name: "",
    jurisdiction: "",
    caseType: CASE_TYPES[0],
    incidentDate: "",
    incidentTime: "",
    location: "",
    department: "",
    officer: "",
    facts: "",
    injuries: "",
    witnesses: "",
    evidence: "",
    legalIssues: "",
    relief: "",
    notes: "",
  });
  const [packet, setPacket] = useState("");
  const [caseId, setCaseId] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const set = useCallback((key, value) => {
    setForm(current => ({ ...current, [key]: value }));
    setPacket("");
    setError("");
  }, []);

  const generate = useCallback(() => {
    if (!form.name.trim() || !form.facts.trim()) {
      setError("Enter the person's name and a factual statement before generating the packet.");
      return;
    }
    const id = `JU-${crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
    const timestamp = new Date().toISOString();
    setCaseId(id);
    setCreatedAt(timestamp);
    setPacket(makePacket(form, id, timestamp));
    setCopied(false);
    setError("");
  }, [form]);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(packet);
      setCopied(true);
    } catch {
      setError("Clipboard access was blocked. Use Download instead.");
    }
  }, [packet]);

  const download = useCallback(() => {
    const blob = new Blob([packet], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `justus-case-${caseId || "packet"}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }, [packet, caseId]);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 text-white">
      <header className="flex items-start gap-3">
        <div className="rounded-xl border border-teal-500/20 bg-teal-500/10 p-3">
          <Gavel className="h-5 w-5 text-teal-400" />
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-tight">Legal Case Workspace</h2>
          <p className="mt-1 text-xs text-white/40">Structured case intake and factual document assembly</p>
        </div>
      </header>

      <div className="flex items-start gap-3 rounded-xl border border-teal-500/15 bg-teal-500/[0.06] p-4">
        <Shield className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
        <p className="text-xs leading-relaxed text-white/55">
          Case details stay in this browser while you work. Generation is local: this module does not send the form to the JustUs API, claim legal research, or invent precedent citations.
        </p>
      </div>

      <section className={sectionClass}>
        <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-teal-400">Case classification</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Packet type">
            <select className={inputClass} value={form.documentType} onChange={e => set("documentType", e.target.value)}>
              {DOCUMENT_TYPES.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </Field>
          <Field label="Case category">
            <select className={inputClass} value={form.caseType} onChange={e => set("caseType", e.target.value)}>
              {CASE_TYPES.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </Field>
          <Field label="Full legal name">
            <input className={inputClass} value={form.name} onChange={e => set("name", e.target.value)} autoComplete="name" />
          </Field>
          <Field label="Court / jurisdiction" hint="Enter the actual court, state, federal district, or other venue.">
            <input className={inputClass} value={form.jurisdiction} onChange={e => set("jurisdiction", e.target.value)} placeholder="e.g. U.S. District Court, Middle District of Tennessee" />
          </Field>
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-teal-400">Incident record</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Incident date">
            <input className={inputClass} type="date" value={form.incidentDate} onChange={e => set("incidentDate", e.target.value)} />
          </Field>
          <Field label="Incident time">
            <input className={inputClass} type="time" value={form.incidentTime} onChange={e => set("incidentTime", e.target.value)} />
          </Field>
          <Field label="Location">
            <input className={inputClass} value={form.location} onChange={e => set("location", e.target.value)} />
          </Field>
          <Field label="Agency / department">
            <input className={inputClass} value={form.department} onChange={e => set("department", e.target.value)} />
          </Field>
          <Field label="Officer / badge details">
            <input className={inputClass} value={form.officer} onChange={e => set("officer", e.target.value)} />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Statement of facts" hint="Record what happened in chronological order. Separate what you personally observed from what someone told you.">
            <textarea className={inputClass + " min-h-36 resize-y"} value={form.facts} onChange={e => set("facts", e.target.value)} />
          </Field>
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-teal-400">Supporting information</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Injuries, losses, and impact">
            <textarea className={inputClass + " min-h-28 resize-y"} value={form.injuries} onChange={e => set("injuries", e.target.value)} />
          </Field>
          <Field label="Witnesses and contact details">
            <textarea className={inputClass + " min-h-28 resize-y"} value={form.witnesses} onChange={e => set("witnesses", e.target.value)} />
          </Field>
          <Field label="Evidence index" hint="List filenames, descriptions, dates, and existing hashes. Files are not uploaded here.">
            <textarea className={inputClass + " min-h-28 resize-y"} value={form.evidence} onChange={e => set("evidence", e.target.value)} />
          </Field>
          <Field label="Legal issues / authorities to verify" hint="Enter citations or questions you want independently checked.">
            <textarea className={inputClass + " min-h-28 resize-y"} value={form.legalIssues} onChange={e => set("legalIssues", e.target.value)} />
          </Field>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Relief or outcome requested">
            <textarea className={inputClass + " min-h-24 resize-y"} value={form.relief} onChange={e => set("relief", e.target.value)} />
          </Field>
          <Field label="Preparation notes">
            <textarea className={inputClass + " min-h-24 resize-y"} value={form.notes} onChange={e => set("notes", e.target.value)} />
          </Field>
        </div>
      </section>

      {error && <p role="alert" className="text-xs text-red-400">{error}</p>}

      <button onClick={generate} className="flex items-center justify-center gap-2 rounded-xl bg-teal-500 py-3 text-xs font-black uppercase text-black transition-colors hover:bg-teal-400">
        <FileText className="h-4 w-4" /> Generate case packet
      </button>

      {packet && (
        <section className={sectionClass}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-teal-400">Packet generated locally</h3>
              <p className="mt-1 font-mono text-[10px] text-white/35">{caseId} · {createdAt}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={copy} className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70 hover:border-teal-500/40">
                {copied ? <CheckCircle className="h-3.5 w-3.5 text-teal-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button onClick={download} className="flex items-center gap-2 rounded-lg border border-teal-500/25 px-3 py-2 text-xs text-teal-400 hover:border-teal-500/50">
                <Download className="h-3.5 w-3.5" /> Download
              </button>
            </div>
          </div>
          <pre className="max-h-[34rem] overflow-auto whitespace-pre-wrap rounded-xl border border-white/5 bg-black/40 p-4 font-mono text-xs leading-relaxed text-white/70">{packet}</pre>
        </section>
      )}
    </div>
  );
}
