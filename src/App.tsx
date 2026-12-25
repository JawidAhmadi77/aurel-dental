import { useEffect, useState } from "react";
import AurelHomePage from "./pages/AurelHomePage";
import AurelDesignSystemPage from "./pages/AurelDesignSystemPage";
import BookingPage from "./pages/AurelBooking";
import AdminPage from "./pages/AurelAdmin";
import {
  AboutPage, ArticlePage, ContactPage, DoctorProfilePage, DoctorsPage, GalleryPage,
  JournalPage, LegalPage, NotFoundPage, ReviewsPage, ServiceDetailPage, ServicesPage,
  TechnologyPage,
} from "./pages/AurelPages";
import { ARTICLES, SERVICES } from "./data/aurelData";

const META: Record<string, [string, string]> = {
  "/": ["AUREL DENTAL — Precision. Confidence. Timeless Smiles.", "A cinematic luxury dental clinic experience — porcelain, champagne gold and calm, precise care."],
  "/about": ["About — AUREL DENTAL", "A calmer kind of dentistry: story, philosophy, values and architectural clinic interior."],
  "/services": ["Services — AUREL DENTAL", "Ten considered dental treatments: implants, veneers, aligners, whitening, preventive and restorative care."],
  "/doctors": ["Doctors — AUREL DENTAL", "A specialist-led team for implantology, cosmetic dentistry and orthodontics."],
  "/gallery": ["Smile Gallery — AUREL DENTAL", "Smiles studied like sculpture — gallery, filters and an honestly framed before-and-after comparison."],
  "/technology": ["Technology — AUREL DENTAL", "3D imaging, intraoral scanning, microscope dentistry and digital treatment planning."],
  "/reviews": ["Patient Reviews — AUREL DENTAL", "No invented reviews. Verified patient words, with permission, will take this space."],
  "/journal": ["Journal — AUREL DENTAL", "Honest editorial guidance on implants, smile design, aligners, gum health and technology."],
  "/contact": ["Contact — AUREL DENTAL", "Begin with a conversation. Clinic details publish when confirmed."],
  "/book-appointment": ["Book Appointment — AUREL DENTAL", "Seven calm steps: treatment, doctor, date, time, details, review, confirmation."],
  "/design-system": ["AUREL DENTAL — Brand Identity & Design System · Phase 01", "Luxury dental brand identity, design tokens, components and premium 3D visual identity."],
  "/privacy": ["Privacy Policy — AUREL DENTAL", "How patient information will be handled when the clinic opens."],
  "/terms": ["Terms & Conditions — AUREL DENTAL", "Terms governing appointments and treatment when the clinic opens."],
  "/admin": ["Admin Demo — AUREL DENTAL", "Administration dashboard UI demonstration with fictional local data."],
};
function setMeta(path: string) {
  const clean = path.replace(/\/$/, "") || "/";
  let meta = META[clean];
  if (!meta && clean.startsWith("/services/")) {
    const sv = SERVICES.find((x) => x.slug === clean.split("/")[2]);
    if (sv) meta = [`${sv.name} — AUREL DENTAL`, sv.short];
  }
  if (!meta && clean.startsWith("/journal/")) {
    const a = ARTICLES.find((x) => x.slug === clean.split("/")[2]);
    if (a) meta = [`${a.title} — AUREL Journal`, a.excerpt];
  }
  if (!meta && clean.startsWith("/admin")) meta = META["/admin"];
  if (!meta && clean.startsWith("/doctors/")) meta = META["/doctors"];
  const [title, desc] = meta ?? ["Page Not Found — AUREL DENTAL", "The page you are looking for does not exist."];
  document.title = title;
  const set = (sel: string, attr: string, val: string) => document.querySelector(sel)?.setAttribute(attr, val);
  set('meta[name="description"]', "content", desc);
  set('meta[property="og:title"]', "content", title);
  set('meta[property="og:description"]', "content", desc);
  const url = `https://jawid-aurel-dental.vercel.app${clean}`;
  set('meta[property="og:url"]', "content", url);
  set('link[rel="canonical"]', "href", url);
}

/* Standalone AUREL DENTAL: / = homepage, /design-system = Phase 01.
   SPA navigation — internal links switch views without reloading. */
/* Luxury motion engine: staggered reveals, image-mask reveals,
   hero/footer parallax, scroll progress. Transform/opacity only,
   rAF-throttled, fully off under reduced-motion. */
function useLuxuryMotion(path: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.querySelector<HTMLElement>(".au-page");
    if (!root) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("au-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    const stagger = (els: HTMLElement[], cls: string) => {
      els.forEach((el, i) => {
        if (el.classList.contains("au-reveal")) return;
        el.classList.add(cls);
        el.style.setProperty("--au-rv-delay", `${Math.min(i % 6, 5) * 80}ms`);
        io.observe(el);
      });
    };
    stagger([...root.querySelectorAll<HTMLElement>(
      ".aup-service-card,.aup-steps li,.aup-team-strip,.aup-tooth-panel,.aup-contact-card,.aup-review,.aup-featured,.aup-cta-in,.aup-form,.aup-compare,.aup-map,.auh-card,.au-card",
    )], "au-rv");
    stagger([...root.querySelectorAll<HTMLElement>(".aup-photo,.aup-wide-photo")], "au-rv-img");
    /* Safety: never leave content hidden */
    const safety = window.setTimeout(() => {
      root.querySelectorAll(".au-rv:not(.au-in),.au-rv-img:not(.au-in)")
        .forEach((el) => el.classList.add("au-in"));
    }, 2600);

    const heroImg = root.querySelector<HTMLElement>(".aup-hero-img");
    const giant = root.querySelector<HTMLElement>(".auh-footer-giant");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty("--au-scroll", max > 0 ? String(Math.min(y / max, 1)) : "0");
        if (heroImg && y < window.innerHeight) heroImg.style.setProperty("--au-py", `${y * 0.16}px`);
        if (giant) {
          const r = giant.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0)
            giant.style.setProperty("--au-gy", `${(window.innerHeight - r.top) * 0.04}px`);
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.clearTimeout(safety); window.removeEventListener("scroll", onScroll); };
  }, [path]);
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => { setMeta(path); }, [path]);
  useLuxuryMotion(path);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    const onClick = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as HTMLElement).closest("a");
      if (!anchor || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (/\.(xml|txt|svg|jpg|png|ico)$/.test(url.pathname)) return;
      if (url.pathname === window.location.pathname && url.hash) {
        event.preventDefault();
        window.history.pushState({}, "", url.hash);
        document.querySelector(url.hash)?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      event.preventDefault();
      window.history.pushState({}, "", url.pathname + url.hash);
      setPath(url.pathname);
      if (url.hash) {
        let tries = 0;
        const jump = () => {
          const target = document.querySelector(url.hash);
          if (target) target.scrollIntoView({ behavior: "instant" as ScrollBehavior });
          else if (tries++ < 20) requestAnimationFrame(jump);
        };
        requestAnimationFrame(jump);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const clean = path.replace(/\/$/, "") || "/";
  const seg = clean.split("/").filter(Boolean);
  const page = renderPage(clean, seg);
  return (<><div className="au-scroll-progress" aria-hidden />
    <div className="au-page" key={clean}>{page}</div></>);
}

function renderPage(clean: string, seg: string[]) {
  if (clean === "/") return <AurelHomePage />;
  if (clean === "/design-system") return <AurelDesignSystemPage />;
  if (clean === "/about") return <AboutPage />;
  if (clean === "/services") return <ServicesPage />;
  if (seg[0] === "services" && seg[1]) return <ServiceDetailPage slug={seg[1]} />;
  if (clean === "/doctors") return <DoctorsPage />;
  if (seg[0] === "doctors" && seg[1]) return <DoctorProfilePage slug={seg[1]} />;
  if (clean === "/gallery") return <GalleryPage />;
  if (clean === "/technology") return <TechnologyPage />;
  if (clean === "/reviews") return <ReviewsPage />;
  if (clean === "/journal") return <JournalPage />;
  if (seg[0] === "journal" && seg[1]) return <ArticlePage slug={seg[1]} />;
  if (clean === "/contact") return <ContactPage />;
  if (clean === "/book-appointment") return <BookingPage />;
  if (clean === "/privacy") return <LegalPage kind="privacy" />;
  if (clean === "/terms") return <LegalPage kind="terms" />;
  if (seg[0] === "admin") return <AdminPage section={seg[1]} />;
  return <NotFoundPage />;
}
