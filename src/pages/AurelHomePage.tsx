import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Check, ChevronDown, Clock, Crosshair,
  Gem, HeartHandshake, Leaf, Microscope, MonitorSmartphone, NotebookPen, Phone,
  Scan, ShieldCheck, Smile, Sparkles, Stethoscope, Sun, Target, User,
} from "lucide-react";
import { AurelLogo, AurelSymbol } from "../components/aurel/AurelLogo";
import AurelTooth3D from "../components/aurel/AurelTooth3D";
import Navbar from "../components/aurel/navigation/Navbar";

/* AUREL DENTAL — Cinematic Luxury Dental Experience (homepage).
   Reference art direction: massive porcelain tooth, champagne-gold orbital
   ring, obsidian field. Built on the Phase 01 design system; the tooth is
   the real WebGL sculpture from Section 12. No fake patient statistics,
   people, testimonials or medical claims — frames awaiting real content
   are labelled as such. */

const NAV = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"],
  ["Doctors", "/doctors"], ["Smile Gallery", "/gallery"], ["Technology", "/technology"],
  ["Journal", "/journal"], ["Contact", "/contact"],
] as const;

const SERVICES = [
  { icon: Gem, color: "#A68D6D", name: "Implant Dentistry", text: "Single teeth to full-arch restoration, planned digitally and placed with guided precision.", tag: "Restorative" },
  { icon: Sparkles, color: "#B08D57", name: "Cosmetic Dentistry", text: "Porcelain veneers and smile design composed around your face — never a template.", tag: "Aesthetic" },
  { icon: Smile, color: "#5F7A72", name: "Orthodontics", text: "Discreet alignment, planned in 3D so you can preview the journey before it begins.", tag: "Alignment" },
  { icon: ShieldCheck, color: "#7C8B6F", name: "Preventive Care", text: "Unhurried examinations and hygiene that protect the smile you already have.", tag: "Essential" },
  { icon: Microscope, color: "#8A6D8C", name: "Endodontics", text: "Microscope-guided root canal therapy, performed calmly and precisely.", tag: "Specialist" },
  { icon: Sun, color: "#C19A3D", name: "Whitening & Hygiene", text: "Enamel-safe brightening and polishing for a naturally luminous finish.", tag: "Aesthetic" },
];

const SPECIALISTS = [
  { role: "Implantology & Restorative Dentistry", img: "/aurel/specialist-1.jpg", alt: "Dentist in a white coat, arms crossed in a bright clinic", note: "Digitally planned implants and full-arch restoration, placed with guided precision." },
  { role: "Cosmetic Dentistry & Smile Design", img: "/aurel/specialist-2.jpg", alt: "Smiling dentist in a white coat", note: "Porcelain veneers and smile design composed around your face, never a template." },
  { role: "Orthodontics & Preventive Care", img: "/aurel/specialist-3.jpg", alt: "Clinician in blue scrubs smiling with arms crossed", note: "Discreet alignment and unhurried preventive care that protects your natural smile." },
];

const TECH = [
  { icon: Scan, color: "#5F7A72", name: "3D Digital Imaging", text: "Three-dimensional views of teeth, bone and airways for planning you can see and understand." },
  { icon: Sparkles, color: "#B08D57", name: "Intraoral Scanning", text: "Comfortable digital impressions — no trays, no guesswork, a precise model in minutes." },
  { icon: Microscope, color: "#8A6D8C", name: "Microscope Dentistry", text: "Magnification that lets us work conservatively, preserving healthy tooth wherever possible." },
  { icon: Gem, color: "#A68D6D", name: "Digital Smile Design", text: "Your future smile composed digitally first, refined together before treatment begins." },
];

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

/* Cinematic motion: perspective reveals, fine-pointer tilt + glare,
   hero layered parallax. Reduced-motion turns everything off. */
function useAurelHomeMotion() {
  useEffect(() => {
    document.title = "AUREL DENTAL — Precision. Confidence. Timeless Smiles.";
    const root = document.querySelector<HTMLElement>(".auh");
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { root.classList.add("au-flat"); return; }
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    const revealEls = root.querySelectorAll<HTMLElement>(".auh-reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("au-in"); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: "0px 0px 16% 0px" });
    revealEls.forEach((el) => { el.classList.add("au-reveal"); io.observe(el); });
    cleanups.push(() => io.disconnect());

    if (fine) {
      root.querySelectorAll<HTMLElement>(".auh-tilt").forEach((el) => {
        const move = (ev: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          el.style.transition = "transform 120ms ease-out";
          el.style.transform = `perspective(950px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg) translateY(-6px) translateZ(12px)`;
          el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
          el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
          el.style.setProperty("--glare", "1");
        };
        const leave = () => {
          el.style.transition = "transform 640ms cubic-bezier(.22,1,.36,1)";
          el.style.transform = ""; el.style.setProperty("--glare", "0");
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });

      const hero = root.querySelector<HTMLElement>(".auh-hero");
      const layers = root.querySelectorAll<HTMLElement>("[data-depth]");
      if (hero) {
        const move = (ev: PointerEvent) => {
          const r = hero.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          layers.forEach((el) => {
            const d = Number(el.dataset.depth || 0);
            el.style.transform = `translate3d(${(x * d).toFixed(1)}px,${(y * d * 0.7).toFixed(1)}px,0)`;
          });
        };
        hero.addEventListener("pointermove", move);
        cleanups.push(() => hero.removeEventListener("pointermove", move));
      }
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);
}

function BookingForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const service = String(fd.get("service") || "");
    const date = String(fd.get("date") || "");
    if (name.length < 2) return setError("Please add your full name.");
    if (phone.replace(/\D/g, "").length < 7) return setError("Please add a valid phone number.");
    if (!service) return setError("Please choose a service.");
    if (!date) return setError("Please choose a preferred date.");
    setError(""); setSent(true);
  };
  if (sent) {
    return (
      <div className="auh-booked" role="status">
        <span className="au-icon-box au-icon-box--dark"><Check size={26} /></span>
        <h3 className="au-h2">Request received.</h3>
        <p className="au-body-lg auh-muted-dark">
          This is a concept demonstration, so nothing was sent. In the live clinic,
          our team would confirm your appointment personally.
        </p>
        <button className="au-btn au-btn--outline" onClick={() => setSent(false)}>Make another request</button>
      </div>
    );
  }
  return (
    <form className="auh-form" onSubmit={submit} noValidate>
      <div className="auh-form-grid">
        <label className="au-field"><span className="au-label"><User size={14} color="#A68D6D" aria-hidden /> Full name</span>
          <input className="au-input" name="name" autoComplete="name" placeholder="Your name" /></label>
        <label className="au-field"><span className="au-label"><Phone size={14} color="#5F7A72" aria-hidden /> Phone</span>
          <input className="au-input" name="phone" type="tel" autoComplete="tel" placeholder="+93 …" /></label>
        <label className="au-field"><span className="au-label"><Stethoscope size={14} color="#8A6D8C" aria-hidden /> Service</span>
          <span className="auh-select-wrap">
            <select className="au-select" name="service" defaultValue="">
              <option value="" disabled>Choose a service</option>
              {SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}
              <option>General consultation</option>
            </select><ChevronDown size={18} aria-hidden />
          </span></label>
        <label className="au-field"><span className="au-label"><CalendarDays size={14} color="#B08D57" aria-hidden /> Preferred date</span>
          <input className="au-input" name="date" type="date" min={today} /></label>
        <label className="au-field auh-field--wide"><span className="au-label"><NotebookPen size={14} color="#7C8B6F" aria-hidden /> Notes <small>(optional)</small></span>
          <textarea className="au-textarea" name="notes" rows={3} placeholder="Anything we should know before your visit…" /></label>
      </div>
      {error && <p className="auh-form-error" role="alert">{error}</p>}
      <button className="au-btn au-btn--primary auh-submit" type="submit">
        Request Appointment <ArrowRight size={17} />
      </button>
      <p className="au-caption">Concept demonstration form — no details leave this page.</p>
    </form>
  );
}

export default function AurelHomePage() {
  useAurelHomeMotion();
  const [compare, setCompare] = useState(52);

  return (
    <div className="aurel auh">
      <a className="auh-skip" href="#philosophy">Skip to content</a>

      {/* ---------- Phase 02 · Premium Navigation ---------- */}
      <Navbar />

      {/* ---------- Hero · cinematic 3D ---------- */}
      <section className="auh-hero" aria-label="Aurel Dental introduction">
        <div className="auh-hero-glow" aria-hidden />
        <div className="au-wrap auh-hero-grid">
          <div className="auh-hero-copy">
            <p className="au-overline auh-hero-label"><span aria-hidden />Aurel Dental · Luxury Clinic</p>
            <h1 className="au-display-xl auh-hero-title" data-depth="10">
              Precision.<br />Confidence.<br /><em>Timeless Smiles.</em>
            </h1>
            <p className="au-body-lg auh-hero-desc" data-depth="6">
              Dentistry composed like architecture — porcelain, glass and champagne
              gold; calm rooms, honest guidance, and a smile designed around you.
            </p>
            <div className="au-btn-row auh-hero-ctas">
              <a className="au-btn au-btn--secondary" href="/book-appointment">
                <CalendarDays size={17} /> Book Appointment</a>
              <a className="au-btn au-btn--outline-light" href="/services">
                Explore Services <ArrowRight size={17} /></a>
            </div>
            <dl className="auh-hero-stats">
              <div><dt><Target size={14} color="#C19A3D" aria-hidden /> Approach</dt><dd>Precision-led</dd></div>
              <div><dt><Leaf size={14} color="#9DB38F" aria-hidden /> Experience</dt><dd>Unhurried &amp; calm</dd></div>
              <div><dt><MonitorSmartphone size={14} color="#9FB8AD" aria-hidden /> Planning</dt><dd>Digital-first</dd></div>
            </dl>
          </div>

          <div className="auh-stage" data-depth="-8">
            <svg className="auh-orbit auh-orbit--main" viewBox="0 0 600 600" aria-hidden>
              <defs>
                <linearGradient id="auh-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#D8C8AD" /><stop offset=".5" stopColor="#A68D6D" />
                  <stop offset="1" stopColor="#D8C8AD" />
                </linearGradient>
              </defs>
              <circle cx="300" cy="300" r="282" fill="none" stroke="url(#auh-gold)" strokeWidth="7" opacity=".9" />
              <circle cx="300" cy="300" r="262" fill="none" stroke="#D8C8AD" strokeWidth="1" opacity=".45" />
              <circle cx="300" cy="18" r="5" fill="#D8C8AD" />
            </svg>
            <svg className="auh-orbit auh-orbit--tilt" viewBox="0 0 600 600" aria-hidden>
              <ellipse cx="300" cy="300" rx="292" ry="118" fill="none" stroke="#D8C8AD" strokeWidth="1.4" opacity=".55" />
            </svg>
            <div className="auh-tooth-wrap"><AurelTooth3D /></div>
            <span className="auh-chip auh-chip--a" data-depth="18"><Gem size={14} color="#D8C8AD" aria-hidden /> Porcelain Ivory</span>
            <span className="auh-chip auh-chip--b" data-depth="24"><Sparkles size={14} color="#C19A3D" aria-hidden /> Champagne Gold</span>
            <span className="auh-chip auh-chip--c" data-depth="14"><Scan size={14} color="#9FB8AD" aria-hidden /> Translucent Glass</span>
            <span className="auh-particle p1" aria-hidden /><span className="auh-particle p2" aria-hidden />
            <span className="auh-particle p3" aria-hidden /><span className="auh-particle p4" aria-hidden />
            <p className="auh-stage-note">Interactive sculpture — move to explore</p>
          </div>
        </div>
        <a className="auh-scroll" href="#philosophy">Scroll<span aria-hidden /></a>
      </section>

      {/* ---------- Philosophy ---------- */}
      <section className="au-section" id="philosophy">
        <div className="au-wrap">
          <Head num="01" label="Brand Philosophy"
            title={<>A calmer kind<br />of <em className="au-italic">dentistry.</em></>}
            intro="We believe a dental clinic should feel like a private gallery — quiet, considered, and built around the person in the chair." />
          <div className="auh-philo">
            <div className="auh-philo-big auh-reveal">
              <img className="auh-philo-img" src="/aurel/dentist-work.jpg" alt="Dentist working precisely under a surgical light" loading="eager" />
              <AurelSymbol size={64} tone="light" />
              <p className="au-display-lg">“Trust is designed,<br /><em className="au-italic">detail by detail.”</em></p>
            </div>
            <div className="auh-philo-cols">
              {[
                { icon: Crosshair, color: "#A68D6D", t: "Precision", d: "Every plan begins digitally — measured, previewed and refined before treatment starts." },
                { icon: HeartHandshake, color: "#5F7A72", t: "Honesty", d: "Options explained in plain language, with time to decide. Nothing is rushed or oversold." },
                { icon: Gem, color: "#B08D57", t: "Craft", d: "Porcelain, glass and champagne tones — materials chosen the way a jeweller chooses stones." },
                { icon: Leaf, color: "#7C8B6F", t: "Calm", d: "Unhurried appointments in rooms designed to lower your shoulders, not raise them." },
              ].map((x) => (
                <article key={x.t} className="au-card auh-tilt auh-reveal">
                  <span className="au-icon-box" style={{ color: x.color, background: `${x.color}1f`, borderColor: `${x.color}66` }}><x.icon size={23} /></span>
                  <h3 className="au-h3">{x.t}</h3><p>{x.d}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Interior ---------- */}
      <section className="au-section au-section--alt" id="interior">
        <div className="au-wrap">
          <Head num="02" label="Clinic Interior"
            title={<>Rooms composed<br />like <em className="au-italic">architecture.</em></>}
            intro="Ivory marble, forest green and champagne light — calm, architectural rooms designed around the person in the chair." />
          <div className="auh-interior">
            <figure className="auh-room auh-room--main auh-reveal">
              <img className="auh-room-img" src="/aurel/interior-main.jpg" alt="Bright luxury dental clinic with treatment suites and gold-framed glass" loading="eager" />
              <figcaption><b>Reception Gallery</b><small>Demo imagery · final clinic photography to follow</small></figcaption>
            </figure>
            <div className="auh-interior-side">
              {[
                { t: "Treatment Suite", d: "Soft daylight, concealed technology, a ceiling composed for calm.", img: "/aurel/interior-suite.jpg", alt: "Modern dental treatment suite with chair and cabinetry" },
                { t: "Consultation Lounge", d: "Where plans are discussed slowly, over the digital model of your smile.", img: "/aurel/consult.jpg", alt: "Dentist discussing a digital scan with a patient" },
                { t: "Materials Library", d: "Porcelain shades and finishes you can hold before you choose.", img: "/aurel/tools.jpg", alt: "Dentist holding precision dental instruments" },
              ].map((x) => (
                <figure key={x.t} className="auh-room auh-room--photo auh-reveal">
                  <img className="auh-room-img" src={x.img} alt={x.alt} loading="eager" />
                  <figcaption><b>{x.t}</b><small>{x.d}</small></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="au-section" id="services">
        <div className="au-wrap">
          <Head num="03" label="Featured Services"
            title={<>Treatments,<br /><em className="au-italic">considered.</em></>}
            intro="A focused menu of restorative, cosmetic and preventive dentistry — each planned digitally, each explained honestly." />
          <div className="au-grid au-grid--3">
            {SERVICES.map((s) => (
              <article key={s.name} className="au-card auh-tilt auh-reveal">
                <div className="auh-card-top">
                  <span className="au-icon-box" style={{ color: s.color, background: `${s.color}1f`, borderColor: `${s.color}66` }}><s.icon size={24} /></span>
                  <span className="au-badge au-badge--outline"><BadgeCheck size={13} color={s.color} aria-hidden /> {s.tag}</span>
                </div>
                <h3 className="au-h3">{s.name}</h3><p>{s.text}</p>
                <a className="au-btn au-btn--text" href="/book-appointment">Book consultation <ArrowRight size={15} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Specialists ---------- */}
      <section className="au-section au-section--dark" id="specialists">
        <div className="au-wrap">
          <Head dark num="04" label="Meet Our Specialists"
            title={<>The hands behind<br />the <em className="au-italic">craft.</em></>}
            intro="A specialist-led team for implants, cosmetic dentistry and orthodontics. Demo imagery shown — named profiles and credentials follow at opening." />
          <div className="au-grid au-grid--3">
            {SPECIALISTS.map((s, i) => (
              <article key={s.role} className="au-card au-doctor auh-tilt auh-reveal">
                <div className="au-doctor-photo">
                  <img className="auh-doctor-img" src={s.img} alt={s.alt} loading="eager" />
                  <span className="au-badge au-badge--dark auh-frame-badge"><Stethoscope size={13} color="#D8C8AD" aria-hidden /> Specialist {String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="au-doctor-body">
                  <p className="au-overline">Specialist</p>
                  <h3 className="au-h3">{s.role}</h3><p>{s.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Smile gallery ---------- */}
      <section className="au-section" id="gallery">
        <div className="au-wrap">
          <Head num="05" label="Smile Transformation Gallery"
            title={<>Smiles, studied<br />like <em className="au-italic">sculpture.</em></>}
            intro="Drag the slider to preview the transformation gallery. Real patient photography appears here only with written consent — demo imagery shown." />
          <div className="auh-gallery">
            <figure className="auh-compare">
              <div className="auh-compare-before" aria-hidden>
                <img className="auh-compare-img auh-compare-img--before" src="/aurel/smile-1.jpg" alt="" loading="eager" /><span>Before</span></div>
              <div className="auh-compare-after" style={{ clipPath: `inset(0 0 0 ${compare}%)` }} aria-hidden>
                <img className="auh-compare-img" src="/aurel/smile-1.jpg" alt="" loading="eager" /><span>After</span>
              </div>
              <span className="auh-compare-line" style={{ left: `${compare}%` }} aria-hidden />
              <input type="range" min={4} max={96} value={compare}
                onChange={(e) => setCompare(Number(e.target.value))}
                aria-label="Compare before and after study frames" />
              <figcaption>Smile transformation gallery — demo imagery, consented patient photography to follow</figcaption>
            </figure>
            <div className="auh-gallery-side">
              {[
                { t: "Veneer Smiles", img: "/aurel/smile-1.jpg", alt: "Woman with a bright confident smile" },
                { t: "Implant Smiles", img: "/aurel/smile-2.jpg", alt: "Man with a natural confident smile" },
                { t: "Alignment Smiles", img: "/aurel/smile-3.jpg", alt: "Woman smiling naturally in soft light" },
              ].map((x) => (
                <figure key={x.t} className="au-imgbox au-imgbox--arch auh-gallery-arch auh-reveal">
                  <img className="auh-gallery-img" src={x.img} alt={x.alt} loading="eager" />
                  <span>{x.t}<small>Demo imagery</small></span>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Technology ---------- */}
      <section className="au-section au-section--obsidian" id="technology">
        <div className="au-wrap">
          <Head dark num="06" label="Advanced Dental Technology"
            title={<>Precision you<br />can <em className="au-italic">see.</em></>}
            intro="Digital tools chosen for one reason: they let you understand your treatment, and let us perform it more conservatively." />
          <div className="au-grid au-grid--4 auh-tech-grid">
            {TECH.map((t) => (
              <article key={t.name} className="auh-tech auh-tilt auh-reveal">
                <span className="au-icon-box au-icon-box--dark" style={{ color: t.color, borderColor: `${t.color}88` }}><t.icon size={24} /></span>
                <h3 className="au-h3">{t.name}</h3><p>{t.text}</p>
              </article>
            ))}
          </div>
          <figure className="auh-tech-photo auh-reveal">
            <img src="/aurel/xray.jpg" alt="Dentist reviewing detailed dental imaging on a light panel" loading="eager" />
            <figcaption><Scan size={15} color="#D8C8AD" aria-hidden /> Digital imaging, reviewed together — demo imagery</figcaption>
          </figure>
          <p className="auh-tech-note auh-reveal">
            <Stethoscope size={18} aria-hidden /> Technology serves the plan — it never replaces clinical judgement.
          </p>
        </div>
      </section>

      {/* ---------- Testimonials (honest frame) ---------- */}
      <section className="au-section au-section--alt" id="stories">
        <div className="au-wrap">
          <Head num="07" label="Patient Stories"
            title={<>Words we will<br /><em className="au-italic">earn.</em></>}
            intro="We do not publish invented reviews. Real patient words — with permission — will take this space." />
          <div className="auh-stories">
            <article className="au-card au-testimonial auh-reveal">
              <span className="au-quote-mark" aria-hidden>“</span>
              <blockquote>Reserved for our first patients' own words.</blockquote>
              <p>Testimonial frame — awaiting real, consented feedback</p>
            </article>
            <div className="auh-principles">
              {[
                { icon: BadgeCheck, color: "#A68D6D", t: "No invented reviews", d: "Every published story will be real, named with permission, and unedited in meaning." },
                { icon: HeartHandshake, color: "#5F7A72", t: "No promised outcomes", d: "We explain possibilities and limits honestly before any treatment begins." },
                { icon: ShieldCheck, color: "#7C8B6F", t: "Your privacy first", d: "Photography and stories appear only with explicit written consent." },
              ].map((x) => (
                <article key={x.t} className="au-card auh-reveal">
                  <span className="au-icon-box" style={{ color: x.color, background: `${x.color}1f`, borderColor: `${x.color}66` }}><x.icon size={21} /></span>
                  <h3 className="au-h4">{x.t}</h3><p>{x.d}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Booking ---------- */}
      <section className="au-section" id="booking">
        <div className="au-wrap auh-booking">
          <div className="auh-booking-copy">
            <div className="au-sec-label"><span className="au-sec-num">08</span><span className="au-overline">Appointment Booking</span></div>
            <h2 className="au-h1">Begin with a<br /><em className="au-italic">conversation.</em></h2>
            <p className="au-body-lg auh-muted-dark">
              Request a consultation and we will confirm personally. Prefer to talk first?
              The clinic desk will be listed here once the clinic opens.
            </p>
            <ul className="auh-booking-points">
              <li><Clock size={17} color="#A68D6D" aria-hidden /> Unhurried first appointments</li>
              <li><ShieldCheck size={17} color="#5F7A72" aria-hidden /> Honest options, in plain language</li>
              <li><CalendarDays size={17} color="#B08D57" aria-hidden /> Digital preview before treatment</li>
            </ul>
          </div>
          <div className="auh-booking-card"><BookingForm /></div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="auh-footer">
        <div className="au-wrap">
          <div className="auh-footer-top">
            <AurelLogo variant="stacked" tone="light" symbolSize={58} showTagline />
            <nav className="auh-footer-nav" aria-label="Footer">
              {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
              <a href="/book-appointment">Book Appointment</a>
              <a href="/design-system">Design System · Phase 01</a>
            </nav>
          </div>
          <p className="auh-footer-giant" aria-hidden>AUREL</p>
          <div className="auh-footer-meta">
            <span>© {new Date().getFullYear()} Aurel Dental — concept demonstration</span>
            <span>Precision · Confidence · Timeless Smiles</span>
            <a href="#philosophy">Back to top <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
