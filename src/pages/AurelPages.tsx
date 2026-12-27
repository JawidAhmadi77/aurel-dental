import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft, ArrowRight, BadgeCheck, BookOpen, CalendarDays, Check,
  ChevronDown, Clock, Crosshair, Gem, HeartHandshake, Leaf, Mail, MapPin, Microscope,
  NotebookPen, Phone, Quote, Scan, Search, Share2, ShieldCheck, Sparkles, Star,
  Stethoscope, User, X,
} from "lucide-react";
import PageShell, { CtaBand, PageHero } from "../components/aurel/PageShell";
import AurelTooth3D from "../components/aurel/AurelTooth3D";
import { AurelSymbol } from "../components/aurel/AurelLogo";
import { ARTICLES, DOCTORS, GALLERY, SERVICES } from "../data/aurelData";

function Head({ num, label, title, intro, dark = false }: {
  num: string; label: string; title: ReactNode; intro: string; dark?: boolean;
}) {
  return (
    <div className="au-sec-head">
      <div>
        <div className="au-sec-label"><span className="au-sec-num">{num}</span><span className="au-overline">{label}</span></div>
        <h2 className="au-h1" style={{ margin: "18px 0 0", color: dark ? "var(--au-bg)" : undefined }}>{title}</h2>
      </div>
      <p className="au-sec-intro au-body-lg" style={{ margin: 0 }}>{intro}</p>
    </div>
  );
}
const iconBox = (color: string) => ({ color, background: `${color}1f`, borderColor: `${color}66` });

/* ================= ABOUT ================= */
export function AboutPage() {
  return (
    <PageShell>
      <PageHero overline="About Aurel Dental" img="/aurel/interior-main.jpg"
        alt="Bright luxury dental clinic with treatment suites and gold-framed glass"
        title={<>A calmer kind<br />of <em className="au-italic">dentistry.</em></>}
        intro="Aurel Dental is composed like a private gallery — quiet rooms, precise digital planning, and honest guidance at every step." />
      <section className="au-section"><div className="au-wrap">
        <Head num="01" label="Clinic Story" title={<>Designed around<br />the <em className="au-italic">person.</em></>}
          intro="We set out to remove everything that makes dentistry feel clinical — rushed appointments, unexplained options, cold rooms — and keep everything that makes it trustworthy." />
        <div className="aup-split">
          <figure className="aup-photo auh-reveal"><img src="/aurel/consult.jpg" alt="Dentist discussing a digital scan with a patient" />
            <figcaption>Consultation, unhurried — demo imagery</figcaption></figure>
          <div className="aup-prose auh-reveal">
            <p className="au-body-lg">Every Aurel plan begins digitally: a scan, photographs, and a conversation about what you notice and what you hope for. Only then do we discuss treatment — with previews where possible, and limits stated plainly.</p>
            <p>Our rooms borrow from architecture and hospitality: ivory marble, forest green, champagne light. Technology is present but concealed, so the experience feels calm while the dentistry stays precise.</p>
            <p>This is a concept demonstration site. Named clinicians, credentials and clinic details will be published here when the clinic opens — nothing on this page is invented.</p>
          </div>
        </div>
      </div></section>
      <section className="au-section au-section--dark"><div className="au-wrap">
        <Head dark num="02" label="Mission & Values" title={<>Trust is designed,<br /><em className="au-italic">detail by detail.</em></>}
          intro="Four values govern every appointment, from the first scan to long-term maintenance." />
        <div className="au-grid au-grid--4">
          {[
            { icon: Crosshair, color: "#C19A3D", t: "Precision", d: "Measured, previewed and refined before treatment starts." },
            { icon: HeartHandshake, color: "#9FB8AD", t: "Honesty", d: "Options in plain language, with time to decide. Nothing oversold." },
            { icon: Gem, color: "#D8C8AD", t: "Craft", d: "Materials chosen the way a jeweller chooses stones." },
            { icon: Leaf, color: "#9DB38F", t: "Calm", d: "Rooms and pacing designed to lower your shoulders." },
          ].map((x) => (
            <article key={x.t} className="auh-tech auh-reveal">
              <span className="au-icon-box au-icon-box--dark" style={{ color: x.color, borderColor: `${x.color}88` }}><x.icon size={24} aria-hidden /></span>
              <h3 className="au-h3">{x.t}</h3><p>{x.d}</p>
            </article>))}
        </div>
      </div></section>
      <section className="au-section au-section--alt"><div className="au-wrap">
        <Head num="03" label="Clinic Interior" title={<>Rooms composed<br />like <em className="au-italic">architecture.</em></>}
          intro="Architectural calm is part of the treatment. Demo imagery shown — final clinic photography follows." />
        <div className="aup-gallery-grid">
          {GALLERY.filter((g) => g.cat === "Clinic").map((g) => (
            <figure key={g.title} className="aup-photo auh-reveal"><img src={g.img} alt={g.alt} loading="lazy" />
              <figcaption>{g.title} — demo imagery</figcaption></figure>))}
        </div>
      </div></section>
      <section className="au-section"><div className="au-wrap">
        <Head num="04" label="Our Approach" title={<>Preview first.<br />Treat <em className="au-italic">conservatively.</em></>}
          intro="Digital planning, magnification and honest sequencing — the clinical standards behind the calm." />
        <div className="au-grid au-grid--3">
          {[
            { icon: Scan, color: "#5F7A72", t: "Digital-first planning", d: "Scans and 3D imaging shape every plan, so decisions are visible and shared." },
            { icon: Microscope, color: "#8A6D8C", t: "Conservative craft", d: "Magnification lets us preserve healthy tooth wherever possible." },
            { icon: ShieldCheck, color: "#7C8B6F", t: "Clinical standards", d: "Sterilisation, consent and records handled to professional standards, explained openly." },
          ].map((x) => (
            <article key={x.t} className="au-card auh-reveal">
              <span className="au-icon-box" style={iconBox(x.color)}><x.icon size={23} aria-hidden /></span>
              <h3 className="au-h3">{x.t}</h3><p>{x.d}</p>
            </article>))}
        </div>
        <div className="aup-team-strip auh-reveal">
          <AurelSymbol size={44} />
          <div><h3 className="au-h3">Meet the specialists</h3>
            <p>Implantology, cosmetic dentistry and orthodontics — profile frames awaiting named clinicians.</p></div>
          <a className="au-btn au-btn--primary" href="/doctors">Our Doctors <ArrowRight size={16} aria-hidden /></a>
        </div>
      </div></section>
      <CtaBand />
    </PageShell>
  );
}

/* ================= SERVICES ================= */
export function ServicesPage() {
  return (
    <PageShell>
      <PageHero overline="Services" img="/aurel/dentist-work.jpg" alt="Dentist working precisely under a surgical light"
        title={<>Treatments,<br /><em className="au-italic">considered.</em></>}
        intro="Ten focused treatments across restore, refine and protect — each planned digitally, each explained honestly, none oversold." />
      <section className="au-section"><div className="au-wrap">
        <div className="aup-service-grid">
          {SERVICES.map((s, i) => (
            <article key={s.slug} className={`aup-service-card auh-reveal${i === 0 ? " aup-service-card--wide" : ""}`}>
              <figure><img src={s.img} alt={s.alt} loading="lazy" />
                <span className="au-badge au-badge--dark aup-card-badge">
                  <s.icon size={13} color={s.color} aria-hidden /> {s.tag}</span></figure>
              <div className="aup-service-body">
                <span className="au-icon-box" style={iconBox(s.color)}><s.icon size={23} aria-hidden /></span>
                <h2 className="au-h3">{s.name}</h2><p>{s.short}</p>
                <a className="au-btn au-btn--text" href={`/services/${s.slug}`}>Learn More <ArrowRight size={15} aria-hidden /></a>
              </div>
            </article>))}
        </div>
      </div></section>
      <CtaBand title={<>Not sure where<br />to <em className="au-italic">begin?</em></>}
        text="Start with a consultation. We will examine, explain and prioritise — you decide with full information." />
    </PageShell>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return <NotFoundPage />;
  const related = SERVICES.filter((x) => x.slug !== slug && x.tag === s.tag)
    .concat(SERVICES.filter((x) => x.slug !== slug && x.tag !== s.tag)).slice(0, 3);
  return (
    <PageShell>
      <PageHero overline={`${s.tag} · Services`} img={s.img} alt={s.alt}
        title={<>{s.name.split(" ").slice(0, -1).join(" ")} <em className="au-italic">{s.name.split(" ").slice(-1)}</em></>}
        intro={s.short}>
        <div className="au-btn-row" style={{ marginTop: 30 }}>
          <a className="au-btn au-btn--secondary" href="/book-appointment"><CalendarDays size={17} aria-hidden /> Book Consultation</a>
          <a className="au-btn au-btn--outline-light" href="/services"><ArrowLeft size={16} aria-hidden /> All Services</a>
        </div>
      </PageHero>
      <section className="au-section"><div className="au-wrap aup-split">
        <div className="aup-prose auh-reveal">
          <p className="au-overline">Introduction</p>
          <h2 className="au-h1">What it is, honestly.</h2>
          <p className="au-body-lg">{s.intro}</p>
          <p><Scan size={16} color={s.color} aria-hidden /> <b>Technology:</b> {s.tech}</p>
          <p className="au-caption">Clinically responsible information only. Suitability and outcomes are assessed individually — no result is guaranteed.</p>
        </div>
        <div className="aup-tooth-panel auh-reveal" aria-label="Interactive 3D porcelain tooth sculpture">
          <AurelTooth3D /><p>Porcelain sculpture — move to explore</p>
        </div>
      </div></section>
      <section className="au-section au-section--alt"><div className="au-wrap">
        <Head num="01" label="Benefits" title={<>Why patients<br /><em className="au-italic">choose it.</em></>}
          intro="The honest advantages — and the limits — are discussed at consultation." />
        <div className="au-grid au-grid--4">
          {s.benefits.map((b) => (
            <article key={b} className="au-card auh-reveal">
              <span className="au-icon-box" style={iconBox(s.color)}><Check size={22} aria-hidden /></span>
              <p style={{ marginTop: 16 }}>{b}</p>
            </article>))}
        </div>
      </div></section>
      <section className="au-section"><div className="au-wrap">
        <Head num="02" label="Treatment Process" title={<>Step by step,<br /><em className="au-italic">calmly.</em></>}
          intro="A clear sequence, agreed before treatment begins. Timelines are individual and confirmed at consultation." />
        <ol className="aup-steps">
          {s.process.map(([t, d], i) => (
            <li key={t} className="auh-reveal"><span className="aup-step-num">{String(i + 1).padStart(2, "0")}</span>
              <div><h3 className="au-h3">{t}</h3><p>{d}</p></div></li>))}
        </ol>
        <figure className="aup-photo aup-wide-photo auh-reveal"><img src={s.img} alt={s.alt} loading="lazy" />
          <figcaption>{s.name} — demo imagery</figcaption></figure>
      </div></section>
      <section className="au-section au-section--alt"><div className="au-wrap">
        <Head num="03" label="Questions" title={<>Asked,<br /><em className="au-italic">answered.</em></>}
          intro="Straight answers. Anything personal is best discussed at consultation." />
        <Faq items={s.faqs} />
      </div></section>
      <section className="au-section"><div className="au-wrap">
        <Head num="04" label="Related Treatments" title={<>Continue<br /><em className="au-italic">exploring.</em></>}
          intro="Treatments often considered alongside this one." />
        <div className="au-grid au-grid--3">
          {related.map((r) => (
            <article key={r.slug} className="au-card auh-reveal">
              <span className="au-icon-box" style={iconBox(r.color)}><r.icon size={23} aria-hidden /></span>
              <h3 className="au-h3">{r.name}</h3><p>{r.short}</p>
              <a className="au-btn au-btn--text" href={`/services/${r.slug}`}>Learn More <ArrowRight size={15} aria-hidden /></a>
            </article>))}
        </div>
      </div></section>
      <CtaBand />
    </PageShell>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="aup-faq">
      {items.map(([q, a], i) => (
        <div key={q} className={`aup-faq-item${open === i ? " is-open" : ""}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{q}</span><ChevronDown size={19} aria-hidden />
          </button>
          {open === i && <p>{a}</p>}
        </div>))}
    </div>
  );
}

/* ================= DOCTORS ================= */
export function DoctorsPage() {
  return (
    <PageShell>
      <PageHero overline="Doctors" img="/aurel/specialist-1.jpg" alt="Dentist in a white coat in a bright clinic"
        title={<>The hands behind<br />the <em className="au-italic">craft.</em></>}
        intro="A specialist-led team. Demo imagery and role frames shown — named profiles, verified credentials and experience publish at opening. We invent none of it." />
      <section className="au-section au-section--dark"><div className="au-wrap">
        <div className="au-grid au-grid--3">
          {DOCTORS.map((d, i) => (
            <article key={d.slug} className="au-card au-doctor auh-reveal">
              <div className="au-doctor-photo">
                <img className="auh-doctor-img" src={d.img} alt={d.alt} loading="lazy" />
                <span className="au-badge au-badge--dark auh-frame-badge">
                  <Stethoscope size={13} color="#D8C8AD" aria-hidden /> Specialist {String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="au-doctor-body">
                <p className="au-overline">Specialist · Demo frame</p>
                <h2 className="au-h3">{d.role}</h2><p>{d.note}</p>
                <p className="au-caption" style={{ marginTop: 10 }}>Name, credentials &amp; experience — verified and published at opening.</p>
                <a className="au-btn au-btn--text" href={`/doctors/${d.slug}`}>View Profile <ArrowRight size={15} aria-hidden /></a>
              </div>
            </article>))}
        </div>
      </div></section>
      <CtaBand />
    </PageShell>
  );
}

export function DoctorProfilePage({ slug }: { slug: string }) {
  const d = DOCTORS.find((x) => x.slug === slug);
  if (!d) return <NotFoundPage />;
  return (
    <PageShell>
      <section className="au-section aup-profile">
        <div className="au-wrap aup-split">
          <figure className="aup-photo aup-photo--arch auh-reveal"><img src={d.img} alt={d.alt} />
            <figcaption>Demo imagery — named portrait at opening</figcaption></figure>
          <div className="aup-prose auh-reveal">
            <p className="au-overline">Specialist Profile · Demo Frame</p>
            <h1 className="au-h1">{d.role}</h1>
            <p className="au-body-lg">{d.note}</p>
            <p>Biography, verified qualifications, languages and professional experience will be published here once the clinician is confirmed. Aurel does not invent medical credentials.</p>
            <h3 className="au-h4">Treatment interests</h3>
            <ul className="aup-checklist">
              {d.interests.map((x) => <li key={x}><Check size={16} color={d.color} aria-hidden /> {x}</li>)}
            </ul>
            <div className="au-btn-row" style={{ marginTop: 26 }}>
              <a className="au-btn au-btn--primary" href="/book-appointment"><CalendarDays size={16} aria-hidden /> Book Appointment</a>
              <a className="au-btn au-btn--outline" href="/doctors"><ArrowLeft size={16} aria-hidden /> All Doctors</a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}

/* ================= GALLERY ================= */
export function GalleryPage() {
  const cats = ["All", "Smiles", "Clinic", "Craft"];
  const [cat, setCat] = useState("All");
  const [light, setLight] = useState<number | null>(null);
  const [compare, setCompare] = useState(52);
  const items = GALLERY.filter((g) => cat === "All" || g.cat === cat);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLight(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <PageShell>
      <PageHero overline="Smile Gallery" img="/aurel/smile-3.jpg" alt="Woman smiling naturally in soft light"
        title={<>Smiles, studied<br />like <em className="au-italic">sculpture.</em></>}
        intro="Demo imagery throughout. Genuine patient photography and documented before-and-after cases appear only with written consent — never fabricated." />
      <section className="au-section"><div className="au-wrap">
        <div className="aup-filters" role="tablist" aria-label="Gallery categories">
          {cats.map((c) => (
            <button key={c} type="button" role="tab" aria-selected={cat === c}
              className={cat === c ? "is-active" : ""} onClick={() => setCat(c)}>{c}</button>))}
        </div>
        <div className="aup-gallery-grid">
          {items.map((g, i) => (
            <figure key={g.title} className="aup-photo aup-photo--btn auh-reveal">
              <button type="button" onClick={() => setLight(i)} aria-label={`Open ${g.title} image`}>
                <img src={g.img} alt={g.alt} loading="lazy" /></button>
              <figcaption>{g.title} · {g.cat} — demo imagery</figcaption>
            </figure>))}
        </div>
        <Head num="01" label="Before & After" title={<>The comparison,<br /><em className="au-italic">honestly framed.</em></>}
          intro="Drag to preview the comparison experience. Real documented cases, with consent, will replace this demo frame." />
        <figure className="auh-compare aup-compare">
          <div className="auh-compare-before" aria-hidden>
            <img className="auh-compare-img auh-compare-img--before" src="/aurel/smile-1.jpg" alt="" /><span>Before</span></div>
          <div className="auh-compare-after" style={{ clipPath: `inset(0 0 0 ${compare}%)` }} aria-hidden>
            <img className="auh-compare-img" src="/aurel/smile-1.jpg" alt="" /><span>After</span></div>
          <span className="auh-compare-line" style={{ left: `${compare}%` }} aria-hidden />
          <input type="range" min={4} max={96} value={compare} onChange={(e) => setCompare(Number(e.target.value))}
            aria-label="Compare before and after demo frames" />
          <figcaption>Demo comparison frame — consented patient cases to follow</figcaption>
        </figure>
      </div></section>
      {light !== null && items[light] && (
        <div className="aup-lightbox" role="dialog" aria-modal="true" aria-label={items[light].title}
          onClick={() => setLight(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={items[light].img} alt={items[light].alt} />
            <figcaption>{items[light].title} — demo imagery</figcaption>
            <button type="button" className="aup-lightbox-close" aria-label="Close image" onClick={() => setLight(null)}>
              <X size={22} aria-hidden /></button>
          </figure>
        </div>)}
      <CtaBand />
    </PageShell>
  );
}

/* ================= TECHNOLOGY ================= */
export function TechnologyPage() {
  const tech = [
    { icon: Scan, color: "#5F7A72", t: "Digital Dental Scanning", d: "Comfortable intraoral scans replace trays, building a precise model of your teeth in minutes." },
    { icon: Sparkles, color: "#B08D57", t: "3D Imaging", d: "Three-dimensional views of teeth, bone and airways for planning you can see and understand." },
    { icon: Microscope, color: "#8A6D8C", t: "Microscope Dentistry", d: "Magnification that lets us work conservatively, preserving healthy tooth wherever possible." },
    { icon: Gem, color: "#A68D6D", t: "Digital Treatment Planning", d: "Smiles and implants composed digitally first, refined together before treatment begins." },
    { icon: ShieldCheck, color: "#7C8B6F", t: "Sterilisation & Hygiene", d: "Instrument processing and surgery hygiene to professional standards, audited and explained openly." },
    { icon: BadgeCheck, color: "#C19A3D", t: "Modern Diagnostics", d: "Imaging only where it changes decisions — explained before it is taken." },
  ];
  return (
    <PageShell>
      <PageHero overline="Technology" img="/aurel/xray.jpg" alt="Dentist reviewing detailed dental imaging on a light panel"
        title={<>Precision you<br />can <em className="au-italic">see.</em></>}
        intro="Tools chosen for one reason: they help you understand your treatment, and help us perform it more conservatively. Equipment availability is confirmed at opening." />
      <section className="au-section au-section--obsidian"><div className="au-wrap">
        <div className="au-grid au-grid--3">
          {tech.map((t) => (
            <article key={t.t} className="auh-tech auh-reveal">
              <span className="au-icon-box au-icon-box--dark" style={{ color: t.color, borderColor: `${t.color}88` }}><t.icon size={24} aria-hidden /></span>
              <h2 className="au-h3">{t.t}</h2><p>{t.d}</p>
            </article>))}
        </div>
        <div className="aup-split" style={{ marginTop: 56 }}>
          <figure className="aup-photo auh-reveal"><img src="/aurel/tools.jpg" alt="Dentist holding precision dental instruments" loading="lazy" />
            <figcaption>Precision instruments — demo imagery</figcaption></figure>
          <div className="aup-tooth-panel auh-reveal" aria-label="Interactive 3D porcelain tooth sculpture">
            <AurelTooth3D /><p>Interactive 3D sculpture — porcelain, glass, champagne gold</p>
          </div>
        </div>
      </div></section>
      <CtaBand />
    </PageShell>
  );
}

/* ================= REVIEWS ================= */
export function ReviewsPage() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (String(fd.get("name") || "").trim().length < 2) return setError("Please add your name.");
    if (String(fd.get("review") || "").trim().length < 10) return setError("Please write a little more about your experience.");
    setError(""); setSent(true);
  };
  return (
    <PageShell>
      <PageHero overline="Patient Reviews" img="/aurel/smile-2.jpg" alt="Man with a natural confident smile"
        title={<>Words we will<br /><em className="au-italic">earn.</em></>}
        intro="No invented reviews, no fabricated ratings. Verified patient words — with permission and source labels — will take this space." />
      <section className="au-section"><div className="au-wrap">
        <div className="aup-stories-grid">
          <article className="au-card au-testimonial auh-reveal">
            <span className="au-quote-mark" aria-hidden>“</span>
            <blockquote>Reserved for our first patients' own words.</blockquote>
            <p><Star size={15} color="#C19A3D" aria-hidden /> Rating shown only when supported by verified reviews</p>
            <p className="au-caption">Source label will appear with every published review.</p>
          </article>
          <div className="aup-principles-col">
            {[
              { icon: BadgeCheck, color: "#A68D6D", t: "Verified only", d: "Every review is tied to a real appointment and published with permission." },
              { icon: Quote, color: "#5F7A72", t: "Unedited in meaning", d: "Words are the patient's own; we do not polish criticism away." },
              { icon: ShieldCheck, color: "#7C8B6F", t: "Privacy first", d: "Names and photographs appear only with explicit written consent." },
            ].map((x) => (
              <article key={x.t} className="au-card auh-reveal">
                <span className="au-icon-box" style={iconBox(x.color)}><x.icon size={21} aria-hidden /></span>
                <h3 className="au-h4">{x.t}</h3><p>{x.d}</p>
              </article>))}
          </div>
        </div>
        <Head num="01" label="Share Your Experience" title={<>Visited us?<br /><em className="au-italic">Tell us.</em></>}
          intro="Review submission opens with the clinic. This demo form validates locally and sends nothing." />
        {sent ? (
          <div className="auh-booked" role="status">
            <span className="au-icon-box au-icon-box--dark"><Check size={26} aria-hidden /></span>
            <h3 className="au-h2">Thank you.</h3>
            <p className="au-body-lg">Concept demonstration — nothing was sent or published.</p>
            <button className="au-btn au-btn--outline" onClick={() => setSent(false)}>Write another</button>
          </div>
        ) : (
          <form className="aup-form auh-reveal" onSubmit={submit} noValidate>
            <div className="auh-form-grid">
              <label className="au-field"><span className="au-label"><User size={14} color="#A68D6D" aria-hidden /> Your name</span>
                <input className="au-input" name="name" autoComplete="name" placeholder="Your name" /></label>
              <label className="au-field"><span className="au-label"><Stethoscope size={14} color="#5F7A72" aria-hidden /> Treatment</span>
                <span className="auh-select-wrap"><select className="au-select" name="treatment" defaultValue="">
                  <option value="" disabled>Choose a treatment</option>
                  {SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}
                </select><ChevronDown size={18} aria-hidden /></span></label>
              <label className="au-field auh-field--wide"><span className="au-label"><NotebookPen size={14} color="#B08D57" aria-hidden /> Your experience</span>
                <textarea className="au-textarea" name="review" rows={4} placeholder="In your own words…" /></label>
            </div>
            {error && <p className="auh-form-error" role="alert">{error}</p>}
            <button className="au-btn au-btn--primary" type="submit">Submit Review <ArrowRight size={16} aria-hidden /></button>
            <p className="au-caption">Demo form — reviews publish only after verification and consent.</p>
          </form>)}
      </div></section>
      <CtaBand />
    </PageShell>
  );
}

/* ================= JOURNAL ================= */
export function JournalPage() {
  const cats = ["All", ...Array.from(new Set(ARTICLES.map((a) => a.category)))];
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const items = useMemo(() => ARTICLES.filter((a) =>
    (cat === "All" || a.category === cat) &&
    (a.title + a.excerpt).toLowerCase().includes(query.toLowerCase())), [cat, query]);
  const featured = ARTICLES[0];
  return (
    <PageShell>
      <PageHero overline="Journal" img="/aurel/consult.jpg" alt="Dentist discussing a digital scan with a patient"
        title={<>Notes on<br /><em className="au-italic">considered care.</em></>}
        intro="An editorial journal of honest dental guidance. Demo articles shown — clinically reviewed pieces publish with named authors at opening." />
      <section className="au-section"><div className="au-wrap">
        <article className="aup-featured auh-reveal">
          <figure><img src={featured.img} alt={featured.alt} /></figure>
          <div>
            <p className="au-overline">Featured · {featured.category}</p>
            <h2 className="au-h1">{featured.title}</h2>
            <p className="au-body-lg">{featured.excerpt}</p>
            <p className="aup-meta"><BookOpen size={15} color="#A68D6D" aria-hidden /> {featured.minutes} min read · {featured.date} · Aurel Editorial (demo)</p>
            <a className="au-btn au-btn--primary" href={`/journal/${featured.slug}`}>Read Article <ArrowRight size={16} aria-hidden /></a>
          </div>
        </article>
        <div className="aup-journal-tools">
          <div className="aup-filters" role="tablist" aria-label="Article categories">
            {cats.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={cat === c}
                className={cat === c ? "is-active" : ""} onClick={() => setCat(c)}>{c}</button>))}
          </div>
          <label className="aup-search"><Search size={17} color="#A68D6D" aria-hidden />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles…" aria-label="Search articles" /></label>
        </div>
        {items.length === 0
          ? <p className="aup-empty" role="status">No articles match — try another search.</p>
          : <div className="aup-service-grid">
              {items.map((a) => (
                <article key={a.slug} className="aup-service-card auh-reveal">
                  <figure><img src={a.img} alt={a.alt} loading="lazy" />
                    <span className="au-badge au-badge--dark aup-card-badge"><a.icon size={13} color={a.color} aria-hidden /> {a.category}</span></figure>
                  <div className="aup-service-body">
                    <h3 className="au-h3">{a.title}</h3><p>{a.excerpt}</p>
                    <p className="aup-meta"><Clock size={14} color="#A68D6D" aria-hidden /> {a.minutes} min · {a.date}</p>
                    <a className="au-btn au-btn--text" href={`/journal/${a.slug}`}>Read More <ArrowRight size={15} aria-hidden /></a>
                  </div>
                </article>))}
            </div>}
      </div></section>
      <CtaBand />
    </PageShell>
  );
}

export function ArticlePage({ slug }: { slug: string }) {
  const a = ARTICLES.find((x) => x.slug === slug);
  const [progress, setProgress] = useState(0);
  const [shared, setShared] = useState("");
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(Math.min(100, (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100));
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!a) return <NotFoundPage />;
  const related = ARTICLES.filter((x) => x.slug !== slug).slice(0, 3);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) { await navigator.share({ title: a.title, url }); setShared("Shared."); }
      else { await navigator.clipboard.writeText(url); setShared("Link copied."); }
    } catch { setShared(""); }
  };
  return (
    <PageShell>
      <div className="aup-progress" style={{ width: `${progress}%` }} aria-hidden />
      <PageHero overline={`Journal · ${a.category}`} img={a.img} alt={a.alt}
        title={a.title} intro={a.excerpt}>
        <p className="aup-meta aup-meta--light">
          <BookOpen size={15} color="#D8C8AD" aria-hidden /> {a.minutes} min read · {a.date} · Aurel Editorial (demo author frame)
        </p>
      </PageHero>
      <section className="au-section"><div className="au-wrap aup-article">
        <aside className="aup-toc" aria-label="Table of contents">
          <p className="au-overline">Contents</p>
          {a.body.map(([h], i) => <a key={h} href={`#part-${i + 1}`}>{h}</a>)}
          <button type="button" className="au-btn au-btn--outline" onClick={share}>
            <Share2 size={15} aria-hidden /> Share</button>
          {shared && <p className="au-caption" role="status">{shared}</p>}
        </aside>
        <article className="aup-prose">
          {a.body.map(([h, p], i) => (
            <div key={h} id={`part-${i + 1}`} className="aup-article-part">
              <h2 className="au-h2">{h}</h2><p className="au-body-lg">{p}</p>
            </div>))}
          <p className="au-caption">Demo article for design presentation. Published medical articles will cite reliable clinical sources and named clinical review.</p>
          <div className="aup-author">
            <AurelSymbol size={40} />
            <div><b>Aurel Editorial</b><p>Author profile frame — named, clinically reviewed authors at opening.</p></div>
          </div>
        </article>
      </div></section>
      <section className="au-section au-section--alt"><div className="au-wrap">
        <Head num="01" label="Related Articles" title={<>Keep<br /><em className="au-italic">reading.</em></>}
          intro="More honest guidance from the journal." />
        <div className="au-grid au-grid--3">
          {related.map((r) => (
            <article key={r.slug} className="au-card auh-reveal">
              <span className="au-icon-box" style={iconBox(r.color)}><r.icon size={22} aria-hidden /></span>
              <h3 className="au-h3">{r.title}</h3><p>{r.excerpt}</p>
              <a className="au-btn au-btn--text" href={`/journal/${r.slug}`}>Read More <ArrowRight size={15} aria-hidden /></a>
            </article>))}
        </div>
      </div></section>
      <CtaBand />
    </PageShell>
  );
}

/* ================= CONTACT ================= */
export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (String(fd.get("name") || "").trim().length < 2) return setError("Please add your name.");
    if (!/^\S+@\S+\.\S+$/.test(String(fd.get("email") || ""))) return setError("Please add a valid email address.");
    if (String(fd.get("message") || "").trim().length < 10) return setError("Please write a little more so we can help.");
    setError(""); setSent(true);
  };
  return (
    <PageShell>
      <PageHero overline="Contact" img="/aurel/interior-suite.jpg" alt="Modern dental treatment suite"
        title={<>Begin with a<br /><em className="au-italic">conversation.</em></>}
        intro="Clinic address, phone, email and hours publish here when confirmed — we invent none of them. The form below is a validated demo." />
      <section className="au-section"><div className="au-wrap aup-split">
        <div>
          <div className="au-grid" style={{ gap: 18 }}>
            {[
              { icon: MapPin, color: "#A68D6D", t: "Visit", d: "Clinic address confirmed at opening. Directions link will appear here." },
              { icon: Phone, color: "#5F7A72", t: "Call", d: "Clinic phone confirmed at opening." },
              { icon: Mail, color: "#B08D57", t: "Write", d: "Clinic email confirmed at opening." },
              { icon: Clock, color: "#7C8B6F", t: "Hours", d: "Working hours confirmed at opening." },
            ].map((x) => (
              <article key={x.t} className="au-card aup-contact-card auh-reveal">
                <span className="au-icon-box" style={iconBox(x.color)}><x.icon size={21} aria-hidden /></span>
                <div><h2 className="au-h4">{x.t}</h2><p>{x.d}</p></div>
              </article>))}
          </div>
          <figure className="aup-photo aup-map auh-reveal">
            <img src="/aurel/interior-main.jpg" alt="Aurel Dental reception gallery — demo imagery" loading="lazy" />
            <figcaption><MapPin size={15} color="#D8C8AD" aria-hidden /> Interactive map &amp; directions — added with the confirmed address</figcaption>
          </figure>
        </div>
        <div className="auh-booking-card">
          {sent ? (
            <div className="auh-booked" role="status">
              <span className="au-icon-box au-icon-box--dark"><Check size={26} aria-hidden /></span>
              <h2 className="au-h2">Message received.</h2>
              <p className="au-body-lg">Concept demonstration — nothing was sent.</p>
              <button className="au-btn au-btn--outline" onClick={() => setSent(false)}>Write another</button>
            </div>
          ) : (
            <form className="auh-form" onSubmit={submit} noValidate>
              <h2 className="au-h2" style={{ marginTop: 0 }}>Send a message</h2>
              <div className="auh-form-grid">
                <label className="au-field"><span className="au-label"><User size={14} color="#A68D6D" aria-hidden /> Full name</span>
                  <input className="au-input" name="name" autoComplete="name" placeholder="Your name" /></label>
                <label className="au-field"><span className="au-label"><Mail size={14} color="#5F7A72" aria-hidden /> Email</span>
                  <input className="au-input" name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
                <label className="au-field auh-field--wide"><span className="au-label"><NotebookPen size={14} color="#B08D57" aria-hidden /> Message</span>
                  <textarea className="au-textarea" name="message" rows={5} placeholder="How can we help?" /></label>
              </div>
              {error && <p className="auh-form-error" role="alert">{error}</p>}
              <button className="au-btn au-btn--primary" type="submit">Send Message <ArrowRight size={16} aria-hidden /></button>
              <p className="au-caption">Demo form — no details leave this page.</p>
            </form>)}
        </div>
      </div></section>
      <CtaBand />
    </PageShell>
  );
}

/* ================= LEGAL / 404 ================= */
export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const privacy = kind === "privacy";
  return (
    <PageShell>
      <PageHero overline="Aurel Dental" title={privacy ? <>Privacy <em className="au-italic">Policy.</em></> : <>Terms &amp; <em className="au-italic">Conditions.</em></>}
        intro={privacy
          ? "How patient information will be handled when the clinic opens. This concept site collects and sends nothing."
          : "The terms that will govern appointments and treatment when the clinic opens. This concept site takes no bookings or payments."} />
      <section className="au-section"><div className="au-wrap au-wrap--narrow aup-prose">
        {(privacy ? [
          ["What we collect", "Only the details needed to arrange and provide care: contact information, relevant medical history, imaging and treatment records. Demo forms on this site send nothing."],
          ["How it is used", "To plan treatment, communicate about appointments, and meet professional record-keeping duties. Never sold, never used for unrelated marketing without consent."],
          ["Photography & reviews", "Images and testimonials publish only with explicit written consent, withdrawable at any time."],
          ["Your rights", "Access, correction and deletion requests will be honoured through the clinic desk once contact details are confirmed."],
        ] : [
          ["Appointments", "Requested times are confirmed personally by the clinic. Demo booking on this site creates no real appointment."],
          ["Treatment consent", "No treatment proceeds without explained options, costs and written consent. Outcomes are never guaranteed."],
          ["Cancellation", "Cancellation terms will be confirmed in writing at booking when the clinic opens."],
          ["This website", "A concept demonstration. Content is general information, not medical advice for any individual."],
        ]).map(([h, p]) => (
          <div key={h} className="aup-article-part"><h2 className="au-h2">{h}</h2><p className="au-body-lg">{p}</p></div>))}
      </div></section>
      <CtaBand />
    </PageShell>
  );
}

export function NotFoundPage() {
  return (
    <PageShell>
      <section className="aup-hero aup-404">
        <div className="au-wrap aup-hero-in" style={{ textAlign: "center", margin: "0 auto" }}>
          <AurelSymbol size={64} tone="light" />
          <p className="au-overline" style={{ marginTop: 24 }}>404 · Page Not Found</p>
          <h1 className="au-display-lg aup-hero-title">This smile is<br /><em className="au-italic">elsewhere.</em></h1>
          <p className="au-body-lg aup-hero-intro" style={{ margin: "22px auto 0" }}>
            The page you are looking for does not exist — but a calmer kind of dentistry does.</p>
          <div className="au-btn-row" style={{ justifyContent: "center", marginTop: 32 }}>
            <a className="au-btn au-btn--secondary" href="/">Return Home <ArrowRight size={16} aria-hidden /></a>
            <a className="au-btn au-btn--outline-light" href="/services">Explore Services</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
