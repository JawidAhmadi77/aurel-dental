import { useEffect, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, CalendarDays, Clock, Instagram, Mail, MapPin, Phone, ShieldCheck,
} from "lucide-react";
import { AurelLogo } from "./AurelLogo";
import Navbar from "./navigation/Navbar";
import { SERVICES } from "../../data/aurelData";

/* Shared shell for inner pages: Phase 02 navbar, dark editorial hero,
   premium multi-column footer. No invented contact details — clinic
   details are labelled as confirmed at opening. */

export function useReveal() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".aup");
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("au-flat"); return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("au-in"); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: "0px 0px 12% 0px" });
    root.querySelectorAll<HTMLElement>(".auh-reveal").forEach((el) => { el.classList.add("au-reveal"); io.observe(el); });
    return () => io.disconnect();
  }, []);
}

export function PageHero({ overline, title, intro, img, alt, children }: {
  overline: string; title: ReactNode; intro: string; img?: string; alt?: string; children?: ReactNode;
}) {
  return (
    <section className="aup-hero">
      {img && <img className="aup-hero-img" src={img} alt={alt || ""} />}
      <div className="aup-hero-shade" aria-hidden />
      <div className="au-wrap aup-hero-in">
        <p className="au-overline aup-hero-over"><span aria-hidden />{overline}</p>
        <h1 className="au-display-lg aup-hero-title">{title}</h1>
        <p className="au-body-lg aup-hero-intro">{intro}</p>
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title = <>Begin with a <em className="au-italic">conversation.</em></>,
  text = "Request a consultation and we will confirm personally. Honest options, in plain language, with time to decide." }: {
  title?: ReactNode; text?: string;
}) {
  return (
    <section className="au-section au-section--obsidian aup-cta">
      <div className="au-wrap aup-cta-in">
        <div>
          <p className="au-overline">Appointment</p>
          <h2 className="au-h1" style={{ margin: "14px 0 0" }}>{title}</h2>
          <p className="au-body-lg aup-cta-text">{text}</p>
        </div>
        <div className="aup-cta-actions">
          <a className="au-btn au-btn--secondary" href="/book-appointment">
            <CalendarDays size={17} aria-hidden /> Book Appointment</a>
          <a className="au-btn au-btn--outline-light" href="/contact">
            Contact the Clinic <ArrowRight size={17} aria-hidden /></a>
          <p className="aup-cta-note"><ShieldCheck size={15} color="#9DB38F" aria-hidden /> No obligation · honest guidance first</p>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="auh-footer aup-footer">
      <div className="au-wrap">
        <div className="aup-footer-grid">
          <div className="aup-footer-brand">
            <AurelLogo variant="stacked" tone="light" symbolSize={54} showTagline />
            <p>Precision. Confidence. Timeless Smiles. Dentistry composed like
              architecture — porcelain, glass and champagne gold.</p>
            <a className="au-btn au-btn--secondary" href="/book-appointment">
              <CalendarDays size={16} aria-hidden /> Book Appointment</a>
          </div>
          <nav aria-label="Explore">
            <h3>Explore</h3>
            {[["About", "/about"], ["Doctors", "/doctors"], ["Smile Gallery", "/gallery"],
              ["Technology", "/technology"], ["Reviews", "/reviews"], ["Journal", "/journal"],
              ["Contact", "/contact"], ["Design System", "/design-system"]].map(([l, h]) => (
              <a key={h} href={h}>{l}</a>))}
          </nav>
          <nav aria-label="Services">
            <h3>Services</h3>
            {SERVICES.slice(0, 7).map((s) => (
              <a key={s.slug} href={`/services/${s.slug}`}>{s.name}</a>))}
            <a href="/services">All Services <ArrowRight size={13} aria-hidden /></a>
          </nav>
          <div className="aup-footer-contact">
            <h3>Clinic</h3>
            <p><MapPin size={15} color="#D8C8AD" aria-hidden /> Address confirmed at opening</p>
            <p><Phone size={15} color="#9FB8AD" aria-hidden /> Phone confirmed at opening</p>
            <p><Mail size={15} color="#C19A3D" aria-hidden /> Email confirmed at opening</p>
            <p><Clock size={15} color="#9DB38F" aria-hidden /> Hours confirmed at opening</p>
            <p><Instagram size={15} color="#D8C8AD" aria-hidden /> Social channels at opening</p>
          </div>
        </div>
        <p className="auh-footer-giant" aria-hidden>AUREL</p>
        <div className="auh-footer-meta">
          <span>© {new Date().getFullYear()} Aurel Dental — concept demonstration</span>
          <span><a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms &amp; Conditions</a></span>
          <a href="/">Back to top <ArrowUpRight size={14} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}

export default function PageShell({ children }: { children: ReactNode }) {
  useReveal();
  return (
    <div className="aurel auh aup">
      <Navbar />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
