import { useEffect, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Check, ChevronRight,
  CircleAlert, Clock, LoaderCircle, MapPin, Phone, ShieldCheck, Sparkles,
  Star, Stethoscope, X,
} from "lucide-react";
import { AurelLogo, AurelSymbol } from "../components/aurel/AurelLogo";
import AurelTooth3D from "../components/aurel/AurelTooth3D";

/* AUREL DENTAL — Phase 01 · Brand Identity & Design System presentation.
   Foundation only: no homepage, no other pages (per Phase 01 instruction). */

function SectionHead({ num, label, title, intro }: { num: string; label: string; title: ReactNode; intro: string }) {
  return (
    <div className="au-sec-head">
      <div>
        <div className="au-sec-label"><span className="au-sec-num">{num}</span><span className="au-overline">{label}</span></div>
        <h2 className="au-h1" style={{ margin: "18px 0 0" }}>{title}</h2>
      </div>
      <p className="au-sec-intro au-body-lg" style={{ margin: 0 }}>{intro}</p>
    </div>
  );
}

const COLORS = [
  { name: "Primary Background", hex: "#F5F1E9", token: "--au-bg", role: "Main page surface. Warm ivory — calm, clean, editorial.", dark: false },
  { name: "Secondary Background", hex: "#EDE5D8", token: "--au-bg-2", role: "Alternating sections, icon wells, quiet panels.", dark: false },
  { name: "Champagne", hex: "#D8C8AD", token: "--au-champagne", role: "Premium accent on dark surfaces; highlights and hairlines.", dark: false },
  { name: "Sand", hex: "#A68D6D", token: "--au-sand", role: "Accent lines, overlines, focus states. Decorative / large text on light.", dark: true },
  { name: "Primary Dark", hex: "#26352F", token: "--au-dark", role: "Brand green. Primary buttons, dark sections, headings on light.", dark: true },
  { name: "Deep Obsidian", hex: "#171B19", token: "--au-obsidian", role: "Footer, deepest surface, hover state of primary actions.", dark: true },
  { name: "Text Primary", hex: "#20231F", token: "--au-text", role: "Body copy on light surfaces. Contrast 14.1 : 1 on ivory (AAA).", dark: true },
  { name: "Text Secondary", hex: "#77766F", token: "--au-text-2", role: "Captions and supporting copy — large or semibold use on ivory.", dark: true },
  { name: "Border", hex: "#DDD5C8", token: "--au-border", role: "Refined thin borders and dividers. Never heavy rules.", dark: false },
];

const TYPE_SCALE = [
  { name: "Display XL", cls: "au-display-xl", sample: "Timeless Smiles", spec: "Cormorant Garamond 500 · clamp(52–96px) · lh 1.05 · ls −0.02em" },
  { name: "Display Large", cls: "au-display-lg", sample: "Precision in every detail", spec: "Cormorant Garamond 500 · clamp(42–68px) · lh 1.05 · ls −0.02em" },
  { name: "Heading 1", cls: "au-h1", sample: "A calmer kind of dentistry", spec: "Cormorant Garamond 500 · clamp(34–52px) · lh 1.08 · ls −0.02em" },
  { name: "Heading 2", cls: "au-h2", sample: "Treatments, considered", spec: "Cormorant Garamond 500 · clamp(28–40px) · lh 1.12 · ls −0.015em" },
  { name: "Heading 3", cls: "au-h3", sample: "Implant dentistry", spec: "Cormorant Garamond 600 · clamp(22–30px) · lh 1.18 · ls −0.01em" },
  { name: "Heading 4", cls: "au-h4", sample: "Consultation & planning", spec: "Manrope 700 · 17px · lh 1.40" },
  { name: "Body Large", cls: "au-body-lg", sample: "Unhurried appointments, honest guidance, and dentistry planned around your life — not the other way round.", spec: "Manrope 400 · 17.5px · lh 1.65" },
  { name: "Body Regular", cls: "au-body", sample: "Every treatment begins with listening. We explain your options clearly, in plain language, before anything is decided.", spec: "Manrope 400 · 16px · lh 1.60" },
  { name: "Body Small", cls: "au-body-sm", sample: "Supporting information, card copy and secondary details sit comfortably at this size.", spec: "Manrope 400 · 14px · lh 1.60" },
  { name: "Caption", cls: "au-caption", sample: "Figure notes, image credits and fine print.", spec: "Manrope 400 · 12px · lh 1.60 · Text Secondary" },
  { name: "Overline", cls: "au-overline", sample: "The Aurel Standard", spec: "Manrope 600 · 11px · ls 0.12em · uppercase · Sand" },
  { name: "Button Text", cls: "au-btn-text", sample: "Book a Consultation", spec: "Manrope 600 · 12px · ls 0.12em · uppercase" },
];

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 80, 96];


/* Elegant 3D depth layer — luxury restraint: gentle tilt, champagne glare,
   layered cover parallax, perspective reveals. Fine-pointer tilt only;
   mobile gets ambient float; reduced-motion turns everything off. */
function useAurel3D() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".aurel");
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { root.classList.add("au-flat"); return; }
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    /* Perspective reveals */
    const revealEls = root.querySelectorAll<HTMLElement>(".au-tile:not(form),.au-card,.au-swatch,.au-type-row");
    revealEls.forEach((el) => el.classList.add("au-reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("au-in"); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: "0px 0px 18% 0px" });
    revealEls.forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    if (fine) {
      /* Pointer tilt + glare (form tile excluded — typing stays stable) */
      const tiltEls = root.querySelectorAll<HTMLElement>(
        ".au-tile:not(form),.au-card,.au-swatch,.au-index,.au-imgbox");
      tiltEls.forEach((el) => {
        el.classList.add("au-3d");
        const max = el.classList.contains("au-index") ? 8 : el.classList.contains("au-swatch") ? 11 : 10;
        const move = (ev: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          el.style.transition = "transform 120ms ease-out";
          el.style.transform = `perspective(950px) rotateY(${(x * max).toFixed(2)}deg) rotateX(${(-y * max).toFixed(2)}deg) translateY(-7px) translateZ(14px)`;
          el.style.boxShadow = `${(-x * 34).toFixed(0)}px ${(26 - y * 20).toFixed(0)}px 64px rgba(38,53,47,.22)`;
          el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
          el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
          el.style.setProperty("--glare", "1");
        };
        const leave = () => {
          el.style.transition = "transform 640ms cubic-bezier(.22,1,.36,1)";
          el.style.transform = "";
          el.style.boxShadow = "";
          el.style.setProperty("--glare", "0");
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });

      /* Layered cover parallax — arcs, logo, headline move at depths */
      const cover = root.querySelector<HTMLElement>(".au-cover");
      const arcs = root.querySelector<HTMLElement>(".au-cover-arcs");
      const logo = root.querySelector<HTMLElement>(".au-cover-logo");
      const index = root.querySelector<HTMLElement>(".au-index");
      const headline = root.querySelector<HTMLElement>(".au-cover .au-display-xl");
      const tag = root.querySelector<HTMLElement>(".au-cover-tag");
      if (cover && arcs) {
        const move = (ev: PointerEvent) => {
          const r = cover.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          arcs.style.transform = `translateY(calc(-50% + ${(y * -44).toFixed(1)}px)) translateX(${(x * -56).toFixed(1)}px) rotate(${(x * 7).toFixed(2)}deg) scale(1.04)`;
          if (logo) logo.style.transform = `perspective(800px) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 11).toFixed(2)}deg) translateZ(42px)`;
          if (headline) headline.style.transform = `translate3d(${(x * 12).toFixed(1)}px,${(y * 8).toFixed(1)}px,0)`;
          if (tag) tag.style.transform = `translate3d(${(x * 7).toFixed(1)}px,${(y * 5).toFixed(1)}px,0)`;
          if (index) index.style.boxShadow = `${(-x * 26).toFixed(0)}px ${(18 - y * 14).toFixed(0)}px 56px rgba(23,27,25,.38)`;
        };
        cover.addEventListener("pointermove", move);
        cleanups.push(() => cover.removeEventListener("pointermove", move));
      }
    }

    /* Mobile ambient 3D — cards tilt gently as they pass screen centre */
    const scrollCards = !fine ? Array.from(root.querySelectorAll<HTMLElement>(".au-card,.au-swatch,.au-tile:not(form)")) : [];
    /* Scroll parallax — swatch chips drift inside their cards */
    const chips = Array.from(root.querySelectorAll<HTMLElement>(".au-swatch-chip"));
    let ticking = false;
    const onScroll = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const vh = window.innerHeight;
        chips.forEach((chip) => {
          const r = chip.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          const p = (r.top + r.height / 2 - vh / 2) / vh;
          chip.style.backgroundPosition = `50% ${(50 + p * 22).toFixed(1)}%`;
          const label = chip.querySelector<HTMLElement>("span");
          if (label) label.style.transform = `translateY(${(p * -12).toFixed(1)}px)`;
        });
        scrollCards.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
          el.style.transform = `perspective(1000px) rotateX(${(p * 3.5).toFixed(2)}deg) translateY(${(p * 6).toFixed(1)}px)`;
        });
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    return () => cleanups.forEach((fn) => fn());
  }, []);
}

export default function AurelDesignSystemPage() {
  useAurel3D();
  useEffect(() => {
    const prev = document.title;
    document.title = "AUREL DENTAL — Brand Identity & Design System · Phase 01";
    window.scrollTo({ top: 0 });
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="aurel">
      {/* Presentation top bar */}
      <header className="au-topbar">
        <div className="au-wrap au-topbar-in">
          <AurelLogo variant="horizontal" symbolSize={38} />
          <nav className="au-topnav" aria-label="Design system sections">
            {[["Identity", "#au-identity"], ["Colour", "#au-colour"], ["Typography", "#au-type"],
              ["Components", "#au-components"], ["Forms", "#au-forms"], ["Layout", "#au-layout"], ["3D Identity", "#au-3d-identity"]].map(([t, h]) => (
              <a key={h} className="au-navlink" href={h}>{t}</a>
            ))}
          </nav>
          <span className="au-badge au-badge--dark"><i />Phase 01</span>
        </div>
      </header>

      {/* Cover */}
      <section className="au-cover">
        <svg className="au-cover-arcs" width="560" height="560" viewBox="0 0 560 560" fill="none" aria-hidden="true">
          {[260, 205, 150, 95].map((r) => (
            <circle key={r} cx="280" cy="280" r={r} stroke="#D8C8AD" strokeOpacity="0.35" />
          ))}
          <circle cx="280" cy="20" r="5" fill="#D8C8AD" />
        </svg>
        <div className="au-wrap au-cover-in">
          <div className="au-cover-grid">
            <div>
              <div className="au-cover-logo"><AurelLogo variant="stacked" tone="light" symbolSize={76} /></div>
              <p className="au-overline" style={{ marginTop: 40 }}>Brand Identity · Design System</p>
              <h1 className="au-display-xl" style={{ margin: "18px 0 0" }}>
                Precision.<br />Confidence.<br /><span className="au-italic" style={{ color: "#D8C8AD" }}>Timeless Smiles.</span>
              </h1>
              <p className="au-cover-tag au-body-lg">
                The foundation of <em>Aurel Dental</em> — a luxury clinic identity shaped by
                hospitality, architecture and editorial calm. Phase 01 only: the system
                every future page will be built from.
              </p>
              <div className="au-btn-row" style={{ marginTop: 36 }}>
                <a className="au-btn au-btn--secondary" href="#au-identity">Explore the System <ArrowRight size={16} /></a>
                <a className="au-btn au-btn--outline-light" href="#au-components">Components</a>
              </div>
            </div>
            <aside className="au-index" aria-label="Index">
              <h3>Index.</h3>
              <ol>
                {[["01", "Creative Direction"], ["02", "Brand Identity & Logo"], ["03", "Colour System"],
                  ["04", "Typography"], ["05", "Components & Forms"], ["06", "Spacing & Layout"],
                  ["07–08", "Details & Motion"], ["12", "Premium 3D Identity"]].map(([n, t]) => (
                  <li key={n}><span>{n}</span><b>{t}</b></li>
                ))}
              </ol>
            </aside>
          </div>
          <div className="au-cover-meta">
            <span>Aurel Dental</span><span>Luxury Dental Clinic</span>
            <span>Phase 01 — Foundation</span><span>Est. MMXXVI</span>
          </div>
        </div>
      </section>

      {/* 01 Creative direction */}
      <section className="au-section" id="au-identity">
        <div className="au-wrap">
          <SectionHead num="01" label="Creative Direction"
            title={<>Quiet luxury, <span className="au-italic">clinical precision.</span></>}
            intro="Inspired by high-end hospitality, premium architectural studios, luxury skincare and Swiss editorial minimalism — never a generic dental template." />
          <div className="au-grid au-grid--3">
            <div className="au-tile">
              <p className="au-tile-label">The feeling</p>
              <div className="au-chips">
                {["Trust", "Elegance", "Precision", "Confidence", "Cleanliness", "Professionalism", "Exclusivity"].map((w) => (
                  <span key={w} className="au-badge">{w}</span>
                ))}
              </div>
              <p className="au-body-sm au-muted" style={{ marginTop: 20 }}>
                Every surface, line and word must communicate these seven qualities before it says anything else.
              </p>
            </div>
            <div className="au-tile">
              <p className="au-tile-label">Brand personality</p>
              <ul className="au-list">
                {["Sophisticated", "Minimal", "Contemporary", "Refined", "Human-centred", "Premium"].map((w) => (
                  <li key={w}><Check size={16} />{w}</li>
                ))}
              </ul>
            </div>
            <div className="au-tile au-tile--dark">
              <p className="au-tile-label">We avoid</p>
              <ul className="au-list">
                {["Generic dental-template aesthetics", "Stock tooth icons & clip-art", "Heavy gradients, blur & glass", "Excessive rounded corners", "Fake medical claims"].map((w) => (
                  <li key={w}><X size={16} />{w}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="au-pattern" style={{ marginTop: 32 }} aria-hidden="true">
            <i style={{ background: "#26352F", color: "#D8C8AD" }}>A+</i>
            <i style={{ background: "#D8C8AD", color: "#26352F" }}>A+</i>
            <i style={{ background: "#F5F1E9", color: "#A68D6D" }}>A+</i>
            <i style={{ background: "#A68D6D", color: "#F5F1E9" }}>A+</i>
            <i style={{ background: "#EDE5D8", color: "#26352F" }}><AurelSymbol size={30} /></i>
            <span className="au-caption" style={{ alignSelf: "center" }}>Brand pattern — monogram discs in palette rotation</span>
          </div>
        </div>
      </section>

      {/* 02 Logo */}
      <section className="au-section au-section--alt">
        <div className="au-wrap">
          <SectionHead num="02" label="Brand Identity"
            title={<>The Aurel <span className="au-italic">mark.</span></>}
            intro="A custom symbol: one refined line draws the crown and twin roots of a tooth; a champagne arc crosses it — the smile line, and the crossbar of the letter A. A precision point sits at its heart." />
          <div className="au-grid au-grid--2">
            <div className="au-tile"><p className="au-tile-label">Primary — Horizontal · Light</p>
              <div className="au-center"><AurelLogo variant="horizontal" symbolSize={56} showTagline /></div></div>
            <div className="au-tile au-tile--dark"><p className="au-tile-label">Primary — Horizontal · Dark</p>
              <div className="au-center"><AurelLogo variant="horizontal" tone="light" symbolSize={56} showTagline /></div></div>
            <div className="au-tile"><p className="au-tile-label">Secondary — Stacked</p>
              <div className="au-center"><AurelLogo variant="stacked" symbolSize={64} /></div></div>
            <div className="au-tile au-tile--obsidian"><p className="au-tile-label">Secondary — Stacked · Obsidian</p>
              <div className="au-center"><AurelLogo variant="stacked" tone="light" symbolSize={64} /></div></div>
            <div className="au-tile"><p className="au-tile-label">Standalone Symbol</p>
              <div className="au-center" style={{ gap: 36 }}>
                <AurelSymbol size={92} /><AurelSymbol size={56} /><AurelSymbol size={32} />
              </div>
              <p className="au-caption" style={{ textAlign: "center" }}>Favicon, avatar, pattern and wayfinding use.</p></div>
            <div className="au-grid" style={{ gap: 20 }}>
              <div className="au-tile"><p className="au-tile-label">Monochrome — Dark</p>
                <div className="au-center" style={{ minHeight: 92 }}><AurelLogo variant="horizontal" tone="mono-dark" symbolSize={44} /></div></div>
              <div className="au-tile au-tile--obsidian"><p className="au-tile-label">Monochrome — Light</p>
                <div className="au-center" style={{ minHeight: 92 }}><AurelLogo variant="horizontal" tone="mono-light" symbolSize={44} /></div></div>
            </div>
          </div>
          <div className="au-grid au-grid--3" style={{ marginTop: 20 }}>
            <div className="au-tile"><p className="au-tile-label">Clear space</p>
              <div className="au-clearspace">
                <i className="au-cs-t">x</i><i className="au-cs-b">x</i><i className="au-cs-l">x</i><i className="au-cs-r">x</i>
                <AurelLogo variant="horizontal" symbolSize={42} />
              </div>
              <p className="au-caption" style={{ marginTop: 14 }}>x = height of the symbol's precision point zone. Nothing enters this space.</p></div>
            <div className="au-tile"><p className="au-tile-label">Minimum size</p>
              <div className="au-center" style={{ gap: 28, minHeight: 110 }}>
                <AurelLogo variant="horizontal" symbolSize={26} /><AurelSymbol size={20} />
              </div>
              <p className="au-caption">Horizontal lockup ≥ 120px wide · symbol ≥ 20px. Below that, symbol only.</p></div>
            <div className="au-tile"><p className="au-tile-label">Never</p>
              <ul className="au-list au-body-sm">
                {["Stretch, rotate or outline the mark", "Recolour outside the palette", "Place on busy photography", "Add shadows, gradients or effects"].map((w) => (
                  <li key={w}><X size={15} />{w}</li>
                ))}
              </ul></div>
          </div>
        </div>
      </section>

      {/* 03 Colour */}
      <section className="au-section" id="au-colour">
        <div className="au-wrap">
          <SectionHead num="03" label="Colour System"
            title={<>Ivory, champagne <span className="au-italic">& deep green.</span></>}
            intro="Nine exact brand colours. No random colours are introduced anywhere in the system — functional error and success tones appear only inside form states." />
          <div className="au-grid au-grid--3 au-swatch-grid">
            {COLORS.map((c) => (
              <article key={c.hex} className="au-swatch">
                <div className="au-swatch-chip" style={{ background: c.hex }}>
                  <span style={{ color: c.dark ? "#F5F1E9" : "#26352F" }}>{c.hex}</span>
                </div>
                <div className="au-swatch-body">
                  <b>{c.name}</b><code>{c.token} · {c.hex}</code><p>{c.role}</p>
                </div>
              </article>
            ))}
          </div>

          <h3 className="au-h3" style={{ margin: "64px 0 8px" }}>Design tokens</h3>
          <p className="au-muted" style={{ maxWidth: "62ch" }}>Primary, secondary, background, text and border tokens — plus interactive states and light / dark surface variations.</p>
          <div className="au-table-scroll" style={{ marginTop: 24 }}>
            <table className="au-token-table">
              <thead><tr><th>Group</th><th>Token</th><th>Value</th><th>Usage</th></tr></thead>
              <tbody>
                {[
                  ["Primary", "--au-dark", "#26352F", "Primary actions, dark sections"],
                  ["Primary", "--au-obsidian", "#171B19", "Hover / pressed, footer"],
                  ["Secondary", "--au-champagne", "#D8C8AD", "Accent on dark, secondary action"],
                  ["Secondary", "--au-sand", "#A68D6D", "Overlines, hairlines, focus"],
                  ["Background", "--au-bg", "#F5F1E9", "Page surface"],
                  ["Background", "--au-bg-2", "#EDE5D8", "Alternating surface"],
                  ["Background", "--au-surface", "#FBF8F2", "Raised card surface (ivory tint)"],
                  ["Text", "--au-text", "#20231F", "Primary copy — 14.1:1 on ivory"],
                  ["Text", "--au-text-2", "#77766F", "Captions / large supporting copy"],
                  ["Text (dark bg)", "--au-bg / --au-champagne", "#F5F1E9 / #D8C8AD", "11.4:1 and 7.8:1 on Primary Dark"],
                  ["Border", "--au-border", "#DDD5C8", "Thin borders, dividers, inputs"],
                  ["Interactive", "hover", "Dark → Obsidian, lift 2px", "Buttons & cards"],
                  ["Interactive", "focus-visible", "2px Sand outline, 3px offset", "Every interactive element"],
                  ["Interactive", "disabled", "42% opacity, no pointer", "Buttons & inputs"],
                ].map(([g, t, v, u]) => (
                  <tr key={t + g}><td>{g}</td><td><code>{t}</code></td>
                    <td>{v.startsWith("#") && <span className="au-dot" style={{ background: v }} />}<code>{v}</code></td><td>{u}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="au-grid au-grid--2" style={{ marginTop: 32 }}>
            <div className="au-tile"><p className="au-tile-label">Light surface</p>
              <h3 className="au-h3" style={{ margin: "0 0 8px" }}>Calm, bright, editorial.</h3>
              <p className="au-muted au-body-sm">Ivory ground, obsidian-ink text, sand hairlines. The default reading surface.</p>
              <div className="au-btn-row" style={{ marginTop: 20 }}>
                <button className="au-btn au-btn--primary" type="button">Primary</button>
                <button className="au-btn au-btn--outline" type="button">Outline</button>
              </div></div>
            <div className="au-tile au-tile--dark"><p className="au-tile-label">Dark surface</p>
              <h3 className="au-h3" style={{ margin: "0 0 8px" }}>Deep green, champagne light.</h3>
              <p className="au-body-sm" style={{ color: "#D8C8AD" }}>For cover moments, testimonials and the footer — used sparingly, always with intent.</p>
              <div className="au-btn-row" style={{ marginTop: 20 }}>
                <button className="au-btn au-btn--secondary" type="button">Secondary</button>
                <button className="au-btn au-btn--outline-light" type="button">Outline</button>
              </div></div>
          </div>
        </div>
      </section>

      {/* 04 Typography */}
      <section className="au-section au-section--alt" id="au-type">
        <div className="au-wrap">
          <SectionHead num="04" label="Typography"
            title={<>Editorial serif, <span className="au-italic">quiet sans.</span></>}
            intro="Cormorant Garamond carries the headlines — elegant, high-contrast, magazine-like. Manrope carries everything else: clean, modern, effortless to read. Sizes scale fluidly with clamp()." />
          <div>
            {TYPE_SCALE.map((t) => (
              <div key={t.name} className="au-type-row">
                <div className="au-type-spec"><b>{t.name}</b>{t.spec}</div>
                <div className={t.cls}>{t.sample}</div>
              </div>
            ))}
          </div>
          <div className="au-grid au-grid--2" style={{ marginTop: 40 }}>
            <div className="au-tile"><p className="au-tile-label">Serif — Cormorant Garamond</p>
              <p className="au-h2" style={{ margin: 0 }}>AaBbCcDdEeFfGg<br /><span className="au-italic">0123456789 — &amp;?</span></p>
              <p className="au-caption" style={{ marginTop: 16 }}>Display & headings only. Italic reserved for one accent word per headline.</p></div>
            <div className="au-tile"><p className="au-tile-label">Sans — Manrope</p>
              <p style={{ fontSize: 26, lineHeight: 1.45, margin: 0, fontWeight: 500 }}>AaBbCcDdEeFfGg<br />0123456789 — &amp;?</p>
              <p className="au-caption" style={{ marginTop: 16 }}>Body, UI, labels and buttons. Weights 400 / 500 / 600 / 700 only.</p></div>
          </div>
        </div>
      </section>

      {/* 05 Components */}
      <section className="au-section" id="au-components">
        <div className="au-wrap">
          <SectionHead num="05" label="Component Library"
            title={<>Every element, <span className="au-italic">considered.</span></>}
            intro="One consistent language across buttons, cards, forms and details — hover, focus and pressed states included. Try them: everything on this page is live." />

          <h3 className="au-h3" style={{ marginBottom: 20 }}>Buttons</h3>
          <div className="au-tile">
            <div className="au-btn-row">
              <button className="au-btn au-btn--primary" type="button">Primary <ArrowRight size={16} /></button>
              <button className="au-btn au-btn--secondary" type="button">Secondary</button>
              <button className="au-btn au-btn--outline" type="button">Outline</button>
              <button className="au-btn au-btn--text" type="button">Text Button <ChevronRight size={15} /></button>
              <button className="au-btn au-btn--icon" type="button" aria-label="Icon button example"><ArrowUpRight size={19} /></button>
              <button className="au-btn au-btn--icon" type="button" aria-label="Call example"><Phone size={18} /></button>
            </div>
            <hr className="au-divider" />
            <div className="au-btn-row">
              <button className="au-btn au-btn--primary" type="button" disabled>Disabled</button>
              <button className="au-btn au-btn--primary" type="button" aria-busy="true">
                <LoaderCircle size={16} className="au-spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Loading
              </button>
              <span className="au-caption">Hover lifts 2px · focus shows a Sand ring · icon slides on hover. Tab through to see focus states.</span>
            </div>
          </div>

          <h3 className="au-h3" style={{ margin: "56px 0 20px" }}>Cards</h3>
          <div className="au-grid au-grid--3">
            <article className="au-card">
              <div className="au-icon-box" style={{ color: "#B08D57", background: "#B08D571f", borderColor: "#B08D5766" }}><Sparkles size={23} /></div>
              <p className="au-overline" style={{ marginTop: 20 }}>Service Card</p>
              <h3 className="au-h3">Cosmetic Dentistry</h3>
              <p>Veneers, whitening and smile design — planned conservatively, finished naturally.</p>
              <button className="au-btn au-btn--text" type="button" style={{ marginTop: 14 }}>Discover <ArrowRight size={15} /></button>
            </article>
            <article className="au-card au-doctor">
              <div className="au-doctor-photo"><img className="au-photo-fill" src="/aurel/specialist-2.jpg" alt="Smiling dentist in a white coat" loading="eager" /></div>
              <div className="au-doctor-body">
                <p className="au-overline">Doctor Card</p>
                <h3 className="au-h3" style={{ marginTop: 8 }}>Doctor Name</h3>
                <p>Specialty · Credentials<br /><span className="au-caption">Demo imagery — real portrait, name and credentials at opening.</span></p>
              </div>
            </article>
            <article className="au-card au-testimonial">
              <p className="au-overline" style={{ color: "#D8C8AD" }}>Testimonial Card</p>
              <div className="au-quote-mark" aria-hidden="true">“</div>
              <blockquote>Patient stories will live here — real words, with permission, never invented.</blockquote>
              <div className="au-stars" aria-label="Five star layout">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={15} fill="currentColor" />)}</div>
              <p style={{ marginTop: 12 }}>Name · Treatment</p>
            </article>
            <article className="au-card au-editorial">
              <div className="au-editorial-img"><img className="au-photo-fill" src="/aurel/smile-1.jpg" alt="Woman with a bright confident smile" loading="eager" /></div>
              <div className="au-editorial-body">
                <p className="au-overline">Editorial Card · Journal</p>
                <h3 className="au-h3">The quiet art of a natural smile</h3>
                <p>Magazine-style stories and guidance, set in the serif voice of the brand.</p>
                <button className="au-btn au-btn--text" type="button" style={{ marginTop: 14 }}>Read <ArrowRight size={15} /></button>
              </div>
            </article>
            <article className="au-card au-image-card">
              <img className="au-photo-fill" src="/aurel/interior-main.jpg" alt="Bright luxury dental clinic interior" loading="eager" />
              <div className="au-image-card-body">
                <p className="au-overline" style={{ color: "#D8C8AD" }}>Image Card</p>
                <h3 className="au-h3" style={{ margin: "8px 0 6px" }}>Inside the clinic</h3>
                <p style={{ color: "#EDE5D8" }}>Full-bleed photography with a soft obsidian fade — text stays legible.</p>
              </div>
            </article>
            <article className="au-card">
              <div className="au-icon-box au-icon-box--dark" style={{ color: "#9DB38F", borderColor: "#7C8B6F88" }}><ShieldCheck size={23} /></div>
              <p className="au-overline" style={{ marginTop: 20 }}>Assurance Card</p>
              <h3 className="au-h3">Sterile. Precise. Calm.</h3>
              <p>Trust-building details presented with the same restraint as everything else.</p>
              <div className="au-chips" style={{ marginTop: 16 }}>
                <span className="au-badge"><i />Certified</span><span className="au-badge au-badge--outline">Since 2026</span>
              </div>
            </article>
          </div>

          <h3 className="au-h3" style={{ margin: "56px 0 20px" }}>Badges · Dividers · Navigation · Icons</h3>
          <div className="au-grid au-grid--2">
            <div className="au-tile">
              <p className="au-tile-label">Badges</p>
              <div className="au-chips">
                <span className="au-badge"><i />Now Booking</span>
                <span className="au-badge au-badge--dark">Phase 01</span>
                <span className="au-badge au-badge--champagne">Premium</span>
                <span className="au-badge au-badge--outline">New</span>
              </div>
              <p className="au-tile-label" style={{ marginTop: 32 }}>Navigation links</p>
              <nav style={{ display: "flex", gap: 28, flexWrap: "wrap" }} aria-label="Example navigation">
                {["Treatments", "Doctors", "Smile Gallery", "Contact"].map((t) => (
                  <a key={t} className="au-navlink" href="#au-components">{t}</a>
                ))}
              </nav>
              <p className="au-tile-label" style={{ marginTop: 32 }}>Section label</p>
              <div className="au-sec-label"><span className="au-sec-num">05</span><span className="au-overline">Component Library</span></div>
            </div>
            <div className="au-tile">
              <p className="au-tile-label">Dividers</p>
              <hr className="au-divider" style={{ marginTop: 0 }} />
              <div className="au-divider au-divider--orn"><span /></div>
              <hr className="au-divider au-divider--fade" />
              <p className="au-tile-label" style={{ marginTop: 28 }}>Icon containers</p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <span className="au-icon-box" style={{ color: "#B08D57", background: "#B08D571f", borderColor: "#B08D5766" }}><CalendarDays size={22} /></span>
                <span className="au-icon-box au-icon-box--square" style={{ color: "#A68D6D", background: "#A68D6D1f", borderColor: "#A68D6D66" }}><Clock size={22} /></span>
                <span className="au-icon-box au-icon-box--dark" style={{ color: "#B7A6C9", borderColor: "#8A6D8C88" }}><Stethoscope size={22} /></span>
                <span className="au-icon-box au-icon-box--outline" style={{ color: "#5F7A72", borderColor: "#5F7A7266" }}><MapPin size={22} /></span>
                <span className="au-icon-box" style={{ color: "#7C8B6F", background: "#7C8B6F1f", borderColor: "#7C8B6F66" }}><BadgeCheck size={22} /></span>
              </div>
              <p className="au-caption" style={{ marginTop: 16 }}>Circle, square, dark and outline wells — every icon in its own relevant colour, one weight throughout.</p>
            </div>
          </div>

          <h3 className="au-h3" style={{ margin: "56px 0 20px" }}>Image containers</h3>
          <div className="au-grid au-grid--3">
            <figure style={{ margin: 0 }}><div className="au-imgbox au-imgbox--arch"><img className="au-photo-fill" src="/aurel/specialist-1.jpg" alt="Dentist portrait in a bright clinic" loading="eager" /></div>
              <figcaption className="au-caption" style={{ marginTop: 10 }}>Signature arch — doctors & portraits.</figcaption></figure>
            <figure style={{ margin: 0 }}><div className="au-imgbox au-imgbox--wide"><img className="au-photo-fill" src="/aurel/interior-suite.jpg" alt="Modern dental treatment suite" loading="eager" /></div>
              <figcaption className="au-caption" style={{ marginTop: 10 }}>Clinic interiors & journal imagery.</figcaption></figure>
            <figure style={{ margin: 0 }}><div className="au-imgbox au-imgbox--circle"><img className="au-photo-fill" src="/aurel/tools.jpg" alt="Precision dental instruments held by a dentist" loading="eager" /></div>
              <figcaption className="au-caption" style={{ marginTop: 10 }}>Avatars, details & pattern moments.</figcaption></figure>
          </div>

          <h3 className="au-h3" style={{ margin: "56px 0 20px" }}>Loading states</h3>
          <div className="au-grid au-grid--3">
            <div className="au-tile au-center" style={{ flexDirection: "column", gap: 16 }}>
              <div className="au-spinner" role="status" aria-label="Loading" /><span className="au-caption">Spinner — Sand arc on Border</span></div>
            <div className="au-tile">
              <div className="au-skeleton" style={{ height: 22, width: "62%", marginBottom: 12 }} />
              <div className="au-skeleton" style={{ height: 14, marginBottom: 8 }} />
              <div className="au-skeleton" style={{ height: 14, width: "84%" }} />
              <p className="au-caption" style={{ marginTop: 14 }}>Skeleton — soft ivory shimmer</p></div>
            <div className="au-tile" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
              <div className="au-progress"><i /></div>
              <span className="au-caption">Progress line — 2px, Sand, editorial easing</span></div>
          </div>
        </div>
      </section>

      {/* Forms */}
      <section className="au-section au-section--alt" id="au-forms">
        <div className="au-wrap">
          <SectionHead num="05" label="Form Elements"
            title={<>Booking, <span className="au-italic">beautifully simple.</span></>}
            intro="Every field shares one voice: uppercase label, ivory surface, thin border, champagne focus glow. Error and success states are calm and clear — never alarming." />
          <form className="au-tile" style={{ padding: "clamp(24px,4vw,48px)" }} onSubmit={(e) => e.preventDefault()}>
            <div className="au-form-grid">
              <div className="au-field">
                <label className="au-label" htmlFor="au-name">Full name</label>
                <input className="au-input" id="au-name" type="text" placeholder="Your name" autoComplete="name" />
              </div>
              <div className="au-field">
                <label className="au-label" htmlFor="au-email">Email</label>
                <input className="au-input" id="au-email" type="email" placeholder="you@example.com" autoComplete="email" />
              </div>
              <div className="au-field">
                <label className="au-label" htmlFor="au-phone">Phone</label>
                <input className="au-input" id="au-phone" type="tel" placeholder="+93 …" autoComplete="tel" />
                <span className="au-hint">We confirm appointments by phone or WhatsApp.</span>
              </div>
              <div className="au-field">
                <label className="au-label" htmlFor="au-treatment">Treatment</label>
                <select className="au-select" id="au-treatment" defaultValue="">
                  <option value="" disabled>Select a treatment</option>
                  <option>General consultation</option><option>Cosmetic dentistry</option>
                  <option>Implants</option><option>Orthodontics</option><option>Whitening</option>
                </select>
              </div>
              <div className="au-field">
                <label className="au-label" htmlFor="au-date">Preferred date</label>
                <input className="au-input" id="au-date" type="date" />
              </div>
              <div className="au-field au-field--error">
                <label className="au-label" htmlFor="au-err">Email — error state</label>
                <input className="au-input" id="au-err" type="email" defaultValue="name@clinic" aria-invalid="true" aria-describedby="au-err-msg" />
                <span className="au-msg au-msg--error" id="au-err-msg"><CircleAlert size={15} /> Please enter a complete email address.</span>
              </div>
              <div className="au-field au-field--success au-span2">
                <label className="au-label" htmlFor="au-ok">Phone — success state</label>
                <input className="au-input" id="au-ok" type="tel" defaultValue="+93 79 000 0000" aria-describedby="au-ok-msg" />
                <span className="au-msg au-msg--success" id="au-ok-msg"><Check size={15} /> Looks good — we can reach you here.</span>
              </div>
              <div className="au-field au-span2">
                <label className="au-label" htmlFor="au-notes">Anything we should know? <small>(optional)</small></label>
                <textarea className="au-textarea" id="au-notes" placeholder="Tell us briefly about your concern…" />
              </div>
              <label className="au-check au-span2">
                <input type="checkbox" defaultChecked />
                <span className="au-check-box"><Check size={14} strokeWidth={3} /></span>
                <span>I agree to be contacted about my appointment. <span className="au-muted">No marketing, ever.</span></span>
              </label>
            </div>
            <div className="au-btn-row" style={{ marginTop: 32 }}>
              <button className="au-btn au-btn--primary" type="submit">Request Appointment <ArrowRight size={16} /></button>
              <span className="au-caption">Demonstration form — Phase 01 system only, nothing is sent.</span>
            </div>
          </form>
        </div>
      </section>

      {/* 06 Spacing & layout */}
      <section className="au-section" id="au-layout">
        <div className="au-wrap">
          <SectionHead num="06" label="Spacing & Layout"
            title={<>Generous space, <span className="au-italic">strict rhythm.</span></>}
            intro="A ten-step spacing scale, three container widths and a twelve-column grid. Whitespace is a brand material — layouts are never crowded." />
          <div className="au-grid au-grid--2">
            <div className="au-tile">
              <p className="au-tile-label">Spacing scale</p>
              {SPACING.map((s, i) => (
                <div key={s} className="au-space-row">
                  <code>--au-s{i + 1}</code>
                  <div className="au-space-bar" style={{ width: `${(s / 96) * 100}%` }} />
                  <code>{s}px</code>
                </div>
              ))}
              <p className="au-caption" style={{ marginTop: 14 }}>Section padding: clamp(96–128px) · Card padding: 24–32px · Gutter: clamp(24–72px)</p>
            </div>
            <div style={{ display: "grid", gap: 20 }}>
              <div className="au-tile">
                <p className="au-tile-label">Containers & breakpoints</p>
                <div className="au-table-scroll"><table className="au-token-table">
                  <tbody>
                    {[["Narrow", "820px", "Reading & forms"], ["Standard", "1200px", "Default page container"],
                      ["Wide", "1440px", "Cover & gallery moments"], ["Mobile", "< 640px", "Single column, 22px gutter"],
                      ["Tablet", "640–1023px", "Two-column grids"], ["Desktop", "≥ 1024px", "Full grid, top navigation"]].map(([a, b, c]) => (
                      <tr key={a}><td><b>{a}</b></td><td><code>{b}</code></td><td>{c}</td></tr>
                    ))}
                  </tbody></table></div>
              </div>
              <div className="au-tile">
                <p className="au-tile-label">Radius</p>
                <div className="au-radius-demo">
                  <figure><div style={{ borderRadius: 4 }} /><figcaption>sm · 4px</figcaption></figure>
                  <figure><div style={{ borderRadius: 10 }} /><figcaption>md · 10px</figcaption></figure>
                  <figure><div style={{ borderRadius: 16 }} /><figcaption>lg · 16px</figcaption></figure>
                  <figure><div style={{ borderRadius: "999px 999px 16px 16px" }} /><figcaption>arch</figcaption></figure>
                  <figure><div style={{ borderRadius: 999, width: 72 }} /><figcaption>pill</figcaption></figure>
                </div>
              </div>
            </div>
          </div>
          <div className="au-tile" style={{ marginTop: 20 }}>
            <p className="au-tile-label">Grid — 12 columns desktop · 4 columns mobile</p>
            <div className="au-cols">{Array.from({ length: 12 }, (_, i) => <i key={i}>{i + 1}</i>)}</div>
          </div>
          <p className="au-tile-label" style={{ margin: "40px 0 16px" }}>Shadow levels — soft, warm, natural</p>
          <div className="au-shadow-demo">
            <div style={{ boxShadow: "var(--au-shadow-sm)" }}><b>Shadow SM</b>Resting cards & tiles</div>
            <div style={{ boxShadow: "var(--au-shadow-md)" }}><b>Shadow MD</b>Hover lift & raised panels</div>
            <div style={{ boxShadow: "var(--au-shadow-lg)" }}><b>Shadow LG</b>Cover moments & overlays</div>
          </div>
        </div>
      </section>

      {/* 07 + 08 Visual details & interaction */}
      <section className="au-section au-section--dark">
        <div className="au-wrap">
          <SectionHead num="07–08" label="Visual Details · Interaction"
            title={<>Restraint is <span className="au-italic" style={{ color: "#D8C8AD" }}>the luxury.</span></>}
            intro="Champagne accents, thin borders, soft natural shadows and carefully controlled highlights. Motion is subtle, meaningful — and fully respects reduced-motion preferences." />
          <div className="au-grid au-grid--3">
            <div className="au-tile" style={{ background: "rgba(245,241,233,.04)", borderColor: "rgba(216,200,173,.3)", color: "#F5F1E9" }}>
              <p className="au-tile-label">Use</p>
              <ul className="au-list au-body-sm">
                {["Subtle champagne accents", "Refined 1px borders", "Soft natural shadows", "Premium image treatments", "Elegant line iconography", "Restrained glass — top bar only"].map((w) => (
                  <li key={w}><Check size={15} />{w}</li>
                ))}
              </ul>
            </div>
            <div className="au-tile" style={{ background: "rgba(245,241,233,.04)", borderColor: "rgba(216,200,173,.3)", color: "#F5F1E9" }}>
              <p className="au-tile-label">Motion tokens</p>
              <ul className="au-list au-body-sm">
                <li><Clock size={15} />Fast 180ms — colour & border</li>
                <li><Clock size={15} />Base 320ms — hover & lift</li>
                <li><Clock size={15} />Slow 640ms — reveals</li>
                <li><Clock size={15} />Easing cubic-bezier(.22,1,.36,1)</li>
                <li><ShieldCheck size={15} />prefers-reduced-motion: fully honoured</li>
              </ul>
            </div>
            <div className="au-tile" style={{ background: "rgba(245,241,233,.04)", borderColor: "rgba(216,200,173,.3)", color: "#F5F1E9" }}>
              <p className="au-tile-label">Interaction states</p>
              <div className="au-btn-row">
                <button className="au-btn au-btn--secondary" type="button">Hover me</button>
                <button className="au-btn au-btn--outline-light" type="button">Focus me</button>
              </div>
              <p className="au-body-sm" style={{ color: "#D8C8AD", marginTop: 18 }}>
                Smooth button hover, elegant card lift, consistent Sand focus rings,
                gentle icon movement. GSAP reserved for meaningful moments in later phases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12 Premium 3D Visual Identity */}
      <section className="au-section au-section--obsidian" id="au-3d-identity">
        <div className="au-wrap">
          <SectionHead num="12" label="Premium 3D Visual Identity"
            title={<>Sculpted light, <span className="au-italic" style={{ color: "#D8C8AD" }}>anatomical truth.</span></>}
            intro="The Aurel tooth is not an icon and never a cartoon — a photorealistic sculpted anatomical form in porcelain ivory, translucent glass and champagne gold, lit like jewellery. It is the main visual subject of the brand: hero moments, covers and campaign key visuals." />
          <div className="au-tooth-stage">
            <AurelTooth3D />
            <div className="au-tooth-caption">
              <span className="au-badge au-badge--champagne"><i />Live 3D — move your cursor</span>
              <span className="au-badge au-badge--outline-light">Scroll turns the sculpture</span>
            </div>
          </div>
          <div className="au-grid au-grid--3" style={{ marginTop: 20 }}>
            {[
              ["Materials", "Porcelain ivory enamel with subsurface warmth; roots dissolve into translucent glass; a champagne-gold band at the neck; pearl iridescence only on the fresnel edge — never glitter."],
              ["Lighting", "Cinematic three-point: warm key from upper right, champagne rim from the left, soft cool fill. One soft contact shadow grounds the float; gold dust stays at whisper density."],
              ["Composition", "Single subject, generous negative space, deep-green field. The tooth floats on the vertical axis, crown toward light, roots toward shadow — precision above, nature below."],
              ["Motion", "Slow idle rotation (±22°) with a gentle float. Pointer tilts the sculpture; scrolling turns it through the section. Nothing spins fast, nothing bounces — luxury moves slowly."],
              ["Technology", "Real-time WebGL raymarching of a signed-distance anatomical form — smooth-union crown, twin tapered roots, occlusal relief. No model file, no three.js, no image: pure mathematics, rendered live."],
              ["Performance", "One shader, capped pixel ratio (1.75 desktop / 1.25 mobile), pauses offscreen and when the tab hides. Reduced-motion renders a single still frame; no WebGL falls back to a composed static panel."],
            ].map(([t, d]) => (
              <div key={t} className="au-tile" style={{ background: "rgba(245,241,233,.04)", borderColor: "rgba(216,200,173,.3)", color: "#F5F1E9" }}>
                <p className="au-tile-label">{t}</p>
                <p className="au-body-sm" style={{ color: "#D8C8AD", margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
          <div className="au-tile" style={{ marginTop: 20, background: "rgba(245,241,233,.04)", borderColor: "rgba(216,200,173,.3)", color: "#F5F1E9" }}>
            <p className="au-tile-label">Specification — never / always</p>
            <div className="au-grid au-grid--2">
              <ul className="au-list au-body-sm">
                {["Never cartoon, clip-art or stock dental icon", "Never flat white on white — always sculpted light", "Never fast spin, bounce or elastic easing"].map((w) => (
                  <li key={w}><X size={15} />{w}</li>
                ))}
              </ul>
              <ul className="au-list au-body-sm">
                {["Always porcelain, glass, champagne gold, pearl", "Always one subject, deep field, soft shadow", "Always slow rotation, pointer + scroll response"].map((w) => (
                  <li key={w}><Check size={15} />{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="au-footer">
        <div className="au-wrap au-footer-in">
          <AurelLogo variant="stacked" tone="light" symbolSize={64} showTagline />
          <div className="au-divider au-divider--orn" style={{ width: "min(420px,80%)" }}><span /></div>
          <small>Phase 01 · Brand Identity & Design System — Complete</small>
          <p className="au-caption" style={{ color: "#D8C8AD", maxWidth: "52ch", margin: 0 }}>
            Foundation only, as instructed. Homepage and further pages arrive in the next phases,
            built entirely from this system.
          </p>
        </div>
      </footer>
    </div>
  );
}
