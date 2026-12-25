import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, ChevronDown, Gem, HeartPulse, Leaf,
  Menu, Microscope, ShieldCheck, Smile, Sparkles, Sun, X, type LucideIcon,
} from "lucide-react";
import { AurelLogo } from "../AurelLogo";
import AurelTooth3D from "../AurelTooth3D";

/* AUREL DENTAL — Phase 02 · Premium Navigation System.
   Desktop: logo left · centre links · Book Appointment right.
   Initial state floats transparently over the obsidian hero; on scroll it
   becomes a floating ivory-glass bar (forest text, champagne border).
   Services opens a mega menu (3 columns + real photography + the small
   porcelain 3D tooth, mounted only while open so the bar stays light).
   Mobile: full-screen forest menu, large editorial links, expandable
   Services. Every link lands on a real route/section. */

type NavItem = { label: string; href: string; section?: string };
const LINKS: NavItem[] = [
  { label: "Home", href: "/", section: "home" },
  { label: "About", href: "/about", section: "about" },
  { label: "Services", href: "/services", section: "services" },
  { label: "Doctors", href: "/doctors", section: "doctors" },
  { label: "Smile Gallery", href: "/gallery", section: "gallery" },
  { label: "Technology", href: "/technology", section: "technology" },
  { label: "Journal", href: "/journal", section: "journal" },
  { label: "Contact", href: "/contact", section: "contact" },
];
const MEGA_SLUGS: Record<string,string> = {
  "Dental Implants":"dental-implants","Cosmetic Dentistry":"cosmetic-dentistry","Veneers":"porcelain-veneers",
  "Invisalign":"invisalign-clear-aligners","Teeth Whitening":"teeth-whitening","Root Canal Treatment":"root-canal-treatment",
  "General Dentistry":"general-dentistry","Preventive Dentistry":"preventive-dentistry","Gum Treatment":"periodontal-care",
};

type Service = { name: string; note: string; icon: LucideIcon; color: string };
const MEGA: { title: string; items: Service[] }[] = [
  { title: "Restore", items: [
    { name: "Dental Implants", note: "Guided, digitally planned", icon: Gem, color: "#A68D6D" },
    { name: "Cosmetic Dentistry", note: "Composed around your face", icon: Sparkles, color: "#B08D57" },
    { name: "Veneers", note: "Hand-finished porcelain", icon: Sun, color: "#C19A3D" },
  ]},
  { title: "Refine", items: [
    { name: "Invisalign", note: "Discreet 3D alignment", icon: Smile, color: "#5F7A72" },
    { name: "Teeth Whitening", note: "Enamel-safe luminosity", icon: BadgeCheck, color: "#7C8B6F" },
    { name: "Root Canal Treatment", note: "Microscope-guided calm", icon: Microscope, color: "#8A6D8C" },
  ]},
  { title: "Protect", items: [
    { name: "General Dentistry", note: "Unhurried examinations", icon: ShieldCheck, color: "#5F7A72" },
    { name: "Preventive Dentistry", note: "Care before repair", icon: Leaf, color: "#7C8B6F" },
    { name: "Gum Treatment", note: "Healthy foundations", icon: HeartPulse, color: "#9C6B5E" },
  ]},
];

export function AppointmentButton({ onClick }: { onClick?: () => void }) {
  return (
    <a className="aun-book" href="/book-appointment" onClick={onClick} aria-label="Book Appointment">
      <span>Book Appointment</span>
      <span className="aun-book-arrow" aria-hidden><ArrowRight size={15} /></span>
    </a>
  );
}

export function NavigationLink({ item, active, onNavigate }: {
  item: NavItem; active: boolean; onNavigate?: () => void;
}) {
  return (
    <a className={`aun-link${active ? " is-active" : ""}`} href={item.href}
      aria-current={active ? "true" : undefined} onClick={onNavigate}>
      {item.label}
    </a>
  );
}

export function MegaMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="aun-mega" id="aun-mega" role="menu" aria-label="Services">
      <div className="aun-mega-cols">
        {MEGA.map((col) => (
          <div key={col.title} className="aun-mega-col">
            <p className="aun-mega-title">{col.title}</p>
            {col.items.map((s) => (
              <a key={s.name} className="aun-mega-item" href={`/services/${MEGA_SLUGS[s.name]}`} role="menuitem" onClick={onClose}>
                <span className="aun-mega-icon" style={{ color: s.color, background: `${s.color}1f`, borderColor: `${s.color}59` }}>
                  <s.icon size={17} aria-hidden />
                </span>
                <span><b>{s.name}</b><small>{s.note}</small></span>
                <ArrowUpRight size={15} className="aun-mega-go" aria-hidden />
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="aun-mega-visual">
        <img src="/aurel/interior-main.jpg" alt="Aurel Dental reception gallery with gold-framed glass" />
        <div className="aun-mega-tooth" aria-hidden><AurelTooth3D /></div>
        <div className="aun-mega-visual-copy">
          <p className="au-overline">The Aurel Standard</p>
          <p>Porcelain, glass and champagne light — dentistry composed like architecture.</p>
          <a className="aun-discover" href="/services" role="menuitem" onClick={onClose}>
            Discover Services <ArrowRight size={15} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}

export function DesktopNavigation({ active, mega, setMega }: {
  active: string; mega: boolean; setMega: (v: boolean) => void;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  return (
    <nav className="aun-links" aria-label="Aurel Dental primary"
      onMouseLeave={() => setMega(false)}>
      {LINKS.map((item) => item.label === "Services" ? (
        <span key={item.label} className="aun-services-wrap"
          onMouseEnter={() => setMega(true)}>
          <button ref={btnRef} type="button"
            className={`aun-link aun-link--btn${active === "services" ? " is-active" : ""}${mega ? " is-open" : ""}`}
            aria-haspopup="menu" aria-expanded={mega} aria-controls="aun-mega"
            onClick={() => setMega(!mega)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault(); setMega(true);
                requestAnimationFrame(() =>
                  document.querySelector<HTMLElement>("#aun-mega a")?.focus());
              }
              if (e.key === "Escape") setMega(false);
            }}>
            Services <ChevronDown size={14} className="aun-chev" aria-hidden />
          </button>
        </span>
      ) : (
        <span key={item.label} onMouseEnter={() => setMega(false)}>
          <NavigationLink item={item} active={active === item.section} />
        </span>
      ))}
    </nav>
  );
}

export function NavigationOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return open
    ? <button type="button" className="aun-overlay" aria-label="Close menu" onClick={onClose} />
    : null;
}

export function MobileNavigation({ open, active, onClose }: {
  open: boolean; active: string; onClose: () => void;
}) {
  const [services, setServices] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const els = [...panelRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])")]
          .filter((el) => el.offsetParent !== null);
        if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="aun-mobile" ref={panelRef} role="dialog" aria-modal="true" aria-label="Aurel Dental menu">
      <div className="aun-mobile-top">
        <AurelLogo tone="light" symbolSize={36} />
        <button type="button" className="aun-close" data-autofocus onClick={onClose} aria-label="Close menu">
          <X size={22} aria-hidden />
        </button>
      </div>
      <nav className="aun-mobile-links" aria-label="Aurel Dental mobile">
        {LINKS.map((item, i) => item.label === "Services" ? (
          <div key={item.label} className="aun-mobile-group">
            <button type="button" className="aun-mobile-link" aria-expanded={services}
              aria-controls="aun-mobile-services" onClick={() => setServices(!services)}>
              <span className="aun-mobile-num">{String(i + 1).padStart(2, "0")}</span>
              Services
              <ChevronDown size={20} className={`aun-chev${services ? " is-open" : ""}`} aria-hidden />
            </button>
            {services && (
              <div className="aun-mobile-services" id="aun-mobile-services">
                {MEGA.flatMap((c) => c.items).map((s) => (
                  <a key={s.name} href={`/services/${MEGA_SLUGS[s.name]}`} onClick={onClose}>
                    <span className="aun-mega-icon" style={{ color: s.color, background: `${s.color}26`, borderColor: `${s.color}66` }}>
                      <s.icon size={15} aria-hidden />
                    </span>{s.name}
                  </a>
                ))}
                <a className="aun-mobile-discover" href="/services" onClick={onClose}>
                  Discover Services <ArrowRight size={15} aria-hidden />
                </a>
              </div>
            )}
          </div>
        ) : (
          <a key={item.label} href={item.href} onClick={onClose}
            className={`aun-mobile-link${active === item.section ? " is-active" : ""}`}
            aria-current={active === item.section ? "true" : undefined}>
            <span className="aun-mobile-num">{String(i + 1).padStart(2, "0")}</span>
            {item.label}
            <ArrowUpRight size={18} className="aun-mobile-go" aria-hidden />
          </a>
        ))}
      </nav>
      <div className="aun-mobile-foot">
        <AppointmentButton onClick={onClose} />
        <p>Precision · Confidence · Timeless Smiles</p>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMegaState] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState(() => {
    const path = window.location.pathname;
    if (path === "/") return "home";
    return LINKS.find((l) => l.href !== "/" && path.startsWith(l.href))?.section ?? "";
  });
  const headerRef = useRef<HTMLElement>(null);
  const closeMobile = useCallback(() => setMobile(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.location.pathname !== "/") return;
    const sections = ["philosophy","services","specialists","gallery","technology","stories","booking"];
    const map: Record<string,string> = { philosophy:"about", services:"services", specialists:"doctors", gallery:"gallery", technology:"technology", stories:"journal", booking:"contact" };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(map[e.target.id] ?? e.target.id); });
    }, { rootMargin: "-38% 0px -55% 0px" });
    sections.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onTop = () => { if (window.scrollY < 240) setActive("home"); };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onTop); };
  }, []);

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaState(false);
        headerRef.current?.querySelector<HTMLElement>("[aria-haspopup='menu']")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMegaState(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [mega]);

  const solid = scrolled || mega;
  return (
    <>
      <header ref={headerRef}
        className={`aun${solid ? " is-scrolled" : ""}${mega ? " is-mega" : ""}`}
        onMouseLeave={() => setMegaState(false)}>
        <div className="aun-bar">
          <a href="/" className="aun-brand" aria-label="Aurel Dental — home">
            <AurelLogo tone={solid ? "dark" : "light"} symbolSize={38} />
          </a>
          <DesktopNavigation active={active} mega={mega} setMega={setMegaState} />
          <div className="aun-actions">
            <AppointmentButton />
            <button type="button" className="aun-toggle" aria-expanded={mobile}
              aria-label="Open menu" onClick={() => setMobile(true)}>
              <Menu size={21} aria-hidden />
            </button>
          </div>
        </div>
        <MegaMenu open={mega} onClose={() => setMegaState(false)} />
      </header>
      <NavigationOverlay open={mobile} onClose={closeMobile} />
      <MobileNavigation open={mobile} active={active} onClose={closeMobile} />
    </>
  );
}
