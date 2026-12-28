import { useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, BadgeCheck, CalendarDays, Check, ChevronLeft, ChevronRight,
  Clock, Mail, NotebookPen, Phone, ShieldCheck, Stethoscope, User,
} from "lucide-react";
import PageShell, { PageHero } from "../components/aurel/PageShell";
import { DOCTORS, SERVICES } from "../data/aurelData";

/* Multi-step booking (demo): treatment → doctor → date → time →
   details → review → confirmation. Availability is simulated locally
   and labelled as such; nothing is sent or stored on a server. */

const STEPS = ["Treatment", "Doctor", "Date", "Time", "Your Details", "Review", "Confirmation"];
const TIMES = ["09:00", "09:45", "10:30", "11:15", "12:00", "13:30", "14:15", "15:00", "15:45", "16:30"];

function nextDays(count: number) {
  const days: Date[] = [];
  const d = new Date(); d.setDate(d.getDate() + 1);
  while (days.length < count) {
    if (d.getDay() !== 0) days.push(new Date(d)); // closed Sundays (demo)
    d.setDate(d.getDate() + 1);
  }
  return days;
}
/* Deterministic demo availability: some slots taken, never shown bookable. */
function slotTaken(dateKey: string, time: string) {
  let h = 0; const s = dateKey + time;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
  return h % 4 === 0;
}

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [week, setWeek] = useState(0);
  const days = useMemo(() => nextDays(21), []);
  const visibleDays = days.slice(week * 7, week * 7 + 7);
  const svc = SERVICES.find((s) => s.slug === service);
  const doc = DOCTORS.find((d) => d.slug === doctor);
  const dateLabel = date
    ? new Date(date + "T12:00:00").toLocaleDateString(undefined,
        { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "";

  const validate = () => {
    if (step === 0 && !service) return "Please choose a treatment.";
    if (step === 1 && !doctor) return "Please choose a doctor, or “No preference”.";
    if (step === 2 && !date) return "Please choose a date.";
    if (step === 3 && !time) return "Please choose an available time.";
    if (step === 4) {
      if (name.trim().length < 2) return "Please add your full name.";
      if (phone.replace(/\D/g, "").length < 7) return "Please add a valid phone number.";
      if (email && !/^\S+@\S+\.\S+$/.test(email)) return "Please check your email address.";
    }
    return "";
  };
  const next = () => {
    const e = validate();
    if (e) { setError(e); return; }
    setError(""); setStep(Math.min(6, step + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => { setError(""); setStep(Math.max(0, step - 1)); };

  return (
    <PageShell>
      <PageHero overline="Book Appointment"
        title={<>Seven calm<br /><em className="au-italic">steps.</em></>}
        intro="Choose treatment, doctor, date and time. This is a demonstration flow — availability is simulated and nothing is sent." />
      <section className="au-section"><div className="au-wrap">
        <div className="aup-book">
          <aside className="aup-book-side" aria-label="Booking progress">
            <ol>
              {STEPS.map((label, i) => (
                <li key={label} className={i === step ? "is-current" : i < step ? "is-done" : ""}
                  aria-current={i === step ? "step" : undefined}>
                  <span>{i < step ? <Check size={15} aria-hidden /> : i + 1}</span>{label}
                </li>))}
            </ol>
            <p className="aup-book-help"><ShieldCheck size={16} color="#5F7A72" aria-hidden />
              Demo only — no real appointment is created and no details leave this page.</p>
            {(svc || doc || date) && step < 6 && (
              <div className="aup-book-summary">
                <p className="au-overline">Your Selection</p>
                {svc && <p><Stethoscope size={15} color={svc.color} aria-hidden /> {svc.name}</p>}
                {doc && <p><User size={15} color={doc.color} aria-hidden /> {doc.role}</p>}
                {doctor === "any" && <p><User size={15} color="#A68D6D" aria-hidden /> No doctor preference</p>}
                {date && <p><CalendarDays size={15} color="#B08D57" aria-hidden /> {dateLabel}{time ? ` · ${time}` : ""}</p>}
              </div>)}
          </aside>

          <div className="aup-book-main">
            {step === 0 && (<>
              <h2 className="au-h2">Select treatment</h2>
              <div className="aup-choice-grid" role="radiogroup" aria-label="Treatment">
                {SERVICES.map((s) => (
                  <button key={s.slug} type="button" role="radio" aria-checked={service === s.slug}
                    className={`aup-choice${service === s.slug ? " is-selected" : ""}`}
                    onClick={() => setService(s.slug)}>
                    <span className="au-icon-box" style={{ color: s.color, background: `${s.color}1f`, borderColor: `${s.color}66` }}>
                      <s.icon size={21} aria-hidden /></span>
                    <b>{s.name}</b><small>{s.tag}</small>
                  </button>))}
              </div></>)}
            {step === 1 && (<>
              <h2 className="au-h2">Choose your doctor</h2>
              <p className="au-caption">Demo specialist frames — named clinicians publish at opening.</p>
              <div className="aup-choice-grid aup-choice-grid--docs" role="radiogroup" aria-label="Doctor">
                {DOCTORS.map((d) => (
                  <button key={d.slug} type="button" role="radio" aria-checked={doctor === d.slug}
                    className={`aup-choice aup-choice--doc${doctor === d.slug ? " is-selected" : ""}`}
                    onClick={() => setDoctor(d.slug)}>
                    <img src={d.img} alt={d.alt} />
                    <b>{d.role}</b><small>Specialist · demo frame</small>
                  </button>))}
                <button type="button" role="radio" aria-checked={doctor === "any"}
                  className={`aup-choice aup-choice--doc${doctor === "any" ? " is-selected" : ""}`}
                  onClick={() => setDoctor("any")}>
                  <span className="au-icon-box" style={{ color: "#A68D6D", background: "#A68D6D1f", borderColor: "#A68D6D66" }}>
                    <BadgeCheck size={22} aria-hidden /></span>
                  <b>No preference</b><small>First available specialist</small>
                </button>
              </div></>)}
            {step === 2 && (<>
              <h2 className="au-h2">Choose a date</h2>
              <p className="au-caption">Demo calendar — Sundays closed. Times shown in your local time zone
                ({Intl.DateTimeFormat().resolvedOptions().timeZone}).</p>
              <div className="aup-week-nav">
                <button type="button" disabled={week === 0} onClick={() => setWeek(week - 1)} aria-label="Previous week">
                  <ChevronLeft size={18} aria-hidden /></button>
                <span>{visibleDays[0]?.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</span>
                <button type="button" disabled={week >= 2} onClick={() => setWeek(week + 1)} aria-label="Next week">
                  <ChevronRight size={18} aria-hidden /></button>
              </div>
              <div className="aup-days" role="radiogroup" aria-label="Date">
                {visibleDays.map((d) => {
                  const key = d.toISOString().slice(0, 10);
                  return (
                    <button key={key} type="button" role="radio" aria-checked={date === key}
                      className={`aup-day${date === key ? " is-selected" : ""}`}
                      onClick={() => { setDate(key); setTime(""); }}>
                      <small>{d.toLocaleDateString(undefined, { weekday: "short" })}</small>
                      <b>{d.getDate()}</b>
                      <small>{d.toLocaleDateString(undefined, { month: "short" })}</small>
                    </button>);
                })}
              </div></>)}
            {step === 3 && (<>
              <h2 className="au-h2">Choose a time</h2>
              <p className="au-caption">{dateLabel} · simulated availability — taken slots cannot be selected.</p>
              <div className="aup-times" role="radiogroup" aria-label="Time">
                {TIMES.map((t) => {
                  const taken = slotTaken(date, t);
                  return (
                    <button key={t} type="button" role="radio" aria-checked={time === t} disabled={taken}
                      className={`aup-time${time === t ? " is-selected" : ""}${taken ? " is-taken" : ""}`}
                      onClick={() => setTime(t)}>
                      <Clock size={14} aria-hidden /> {t}{taken ? <small>Taken</small> : null}
                    </button>);
                })}
              </div></>)}
            {step === 4 && (<>
              <h2 className="au-h2">Your details</h2>
              <p className="au-caption">Only what the clinic needs to confirm — no sensitive medical information here.</p>
              <div className="auh-form-grid" style={{ marginTop: 22 }}>
                <label className="au-field"><span className="au-label"><User size={14} color="#A68D6D" aria-hidden /> Full name</span>
                  <input className="au-input" value={name} onChange={(e) => setName(e.target.value)}
                    autoComplete="name" placeholder="Your name" /></label>
                <label className="au-field"><span className="au-label"><Phone size={14} color="#5F7A72" aria-hidden /> Phone</span>
                  <input className="au-input" value={phone} onChange={(e) => setPhone(e.target.value)}
                    type="tel" autoComplete="tel" placeholder="+93 …" /></label>
                <label className="au-field"><span className="au-label"><Mail size={14} color="#B08D57" aria-hidden /> Email <small>(optional)</small></span>
                  <input className="au-input" value={email} onChange={(e) => setEmail(e.target.value)}
                    type="email" autoComplete="email" placeholder="you@example.com" /></label>
                <label className="au-field"><span className="au-label"><NotebookPen size={14} color="#7C8B6F" aria-hidden /> Notes <small>(optional)</small></span>
                  <input className="au-input" value={notes} onChange={(e) => setNotes(e.target.value)}
                    placeholder="Anything we should know…" /></label>
              </div></>)}
            {step === 5 && (<>
              <h2 className="au-h2">Review your appointment</h2>
              <dl className="aup-review">
                <div><dt><Stethoscope size={15} color="#A68D6D" aria-hidden /> Treatment</dt><dd>{svc?.name}</dd></div>
                <div><dt><User size={15} color="#5F7A72" aria-hidden /> Doctor</dt>
                  <dd>{doctor === "any" ? "No preference — first available" : doc?.role}</dd></div>
                <div><dt><CalendarDays size={15} color="#B08D57" aria-hidden /> Date</dt><dd>{dateLabel}</dd></div>
                <div><dt><Clock size={15} color="#7C8B6F" aria-hidden /> Time</dt><dd>{time} (your local time)</dd></div>
                <div><dt><User size={15} color="#8A6D8C" aria-hidden /> Patient</dt><dd>{name} · {phone}{email ? ` · ${email}` : ""}</dd></div>
                {notes && <div><dt><NotebookPen size={15} color="#9C6B5E" aria-hidden /> Notes</dt><dd>{notes}</dd></div>}
              </dl>
              <p className="au-caption">Demo review — confirming creates no real booking and sends no notification.</p>
            </>)}
            {step === 6 && (
              <div className="auh-booked" role="status">
                <span className="au-icon-box au-icon-box--dark"><Check size={28} aria-hidden /></span>
                <h2 className="au-h1">Request received.</h2>
                <p className="au-body-lg">
                  {svc?.name} · {dateLabel} at {time}.<br />
                  This is a concept demonstration, so no appointment was created.
                  In the live clinic, our team would confirm personally and prevent duplicate bookings.
                </p>
                <div className="au-btn-row" style={{ justifyContent: "center" }}>
                  <a className="au-btn au-btn--primary" href="/">Return Home</a>
                  <button className="au-btn au-btn--outline" onClick={() => { setStep(0); setTime(""); setDate(""); }}>
                    Book Another</button>
                </div>
              </div>)}

            {error && <p className="auh-form-error" role="alert">{error}</p>}
            {step < 6 && (
              <div className="aup-book-nav">
                <button type="button" className="au-btn au-btn--outline" disabled={step === 0} onClick={back}>
                  <ArrowLeft size={16} aria-hidden /> Back</button>
                <button type="button" className="au-btn au-btn--primary" onClick={next}>
                  {step === 5 ? "Confirm Request" : "Continue"} <ArrowRight size={16} aria-hidden /></button>
              </div>)}
          </div>
        </div>
      </div></section>
    </PageShell>
  );
}
