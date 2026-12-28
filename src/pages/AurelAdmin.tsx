import { useMemo, useState } from "react";
import {
  ArrowLeft, BarChart3, BookOpen, CalendarDays, Check, LayoutDashboard, Lock,
  Search, Settings, ShieldCheck, Star, Stethoscope, Trash2, User, X,
} from "lucide-react";
import { AurelLogo } from "../components/aurel/AurelLogo";
import { ARTICLES, DOCTORS, SERVICES } from "../data/aurelData";

/* Admin dashboard — UI DEMO ONLY. Fictional local records, no real
   authentication, no patient data, no server. Production requires
   secure server-side auth + RLS (e.g. Supabase) before any real use. */

type Appt = { id: number; patient: string; service: string; doctor: string; when: string; status: string };
const INITIAL_APPTS: Appt[] = [
  { id: 1, patient: "Demo Patient A", service: "Dental Implants", doctor: "Implantology", when: "Tomorrow · 09:00", status: "Confirmed" },
  { id: 2, patient: "Demo Patient B", service: "Porcelain Veneers", doctor: "Cosmetic", when: "Tomorrow · 10:30", status: "Pending" },
  { id: 3, patient: "Demo Patient C", service: "Invisalign & Clear Aligners", doctor: "Orthodontics", when: "Tomorrow · 13:30", status: "Confirmed" },
  { id: 4, patient: "Demo Patient D", service: "Preventive Dentistry", doctor: "Orthodontics", when: "In 2 days · 09:45", status: "Pending" },
  { id: 5, patient: "Demo Patient E", service: "Root Canal Treatment", doctor: "Implantology", when: "In 2 days · 15:00", status: "Completed" },
  { id: 6, patient: "Demo Patient F", service: "Teeth Whitening", doctor: "Cosmetic", when: "In 3 days · 11:15", status: "Cancelled" },
];
const SECTIONS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, color: "#A68D6D" },
  { id: "appointments", label: "Appointments", icon: CalendarDays, color: "#5F7A72" },
  { id: "doctors", label: "Doctors", icon: Stethoscope, color: "#B08D57" },
  { id: "services", label: "Services", icon: ShieldCheck, color: "#7C8B6F" },
  { id: "articles", label: "Articles", icon: BookOpen, color: "#8A6D8C" },
  { id: "reviews", label: "Reviews", icon: Star, color: "#C19A3D" },
  { id: "settings", label: "Settings", icon: Settings, color: "#9C6B5E" },
] as const;
type SectionId = typeof SECTIONS[number]["id"];
const PAGE_SIZE = 4;

export default function AdminPage({ section: initial }: { section?: string }) {
  const valid = SECTIONS.some((s) => s.id === initial) ? (initial as SectionId) : "dashboard";
  const [section, setSection] = useState<SectionId>(valid);
  const [appts, setAppts] = useState(INITIAL_APPTS);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [notice, setNotice] = useState("");
  const [settings, setSettings] = useState({ name: "Aurel Dental", demo: true, reviews: false });

  const filtered = useMemo(() => appts.filter((a) =>
    (statusFilter === "All" || a.status === statusFilter) &&
    (a.patient + a.service + a.doctor).toLowerCase().includes(query.toLowerCase())), [appts, query, statusFilter]);
  const pageItems = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const go = (id: SectionId) => {
    setSection(id); setPage(0);
    window.history.pushState({}, "", id === "dashboard" ? "/admin" : `/admin/${id}`);
  };
  const act = (id: number, status: string) => {
    setAppts((xs) => xs.map((a) => (a.id === id ? { ...a, status } : a)));
    setNotice(`Demo appointment marked ${status.toLowerCase()}. Nothing was saved to a server.`);
  };

  return (
    <div className="aurel aup-admin">
      <aside className="aup-admin-side">
        <a href="/" aria-label="Aurel Dental home"><AurelLogo tone="light" symbolSize={36} /></a>
        <p className="aup-admin-badge"><Lock size={13} aria-hidden /> Admin · UI Demo</p>
        <nav aria-label="Admin">
          {SECTIONS.map((s) => (
            <button key={s.id} type="button" className={section === s.id ? "is-active" : ""}
              aria-current={section === s.id ? "page" : undefined} onClick={() => go(s.id)}>
              <s.icon size={18} color={s.color} aria-hidden /> {s.label}
            </button>))}
        </nav>
        <a className="aup-admin-back" href="/"><ArrowLeft size={15} aria-hidden /> Back to website</a>
        <p className="aup-admin-note">Fictional local data. No real login, patient data or database —
          production needs secure server-side auth &amp; row-level security.</p>
      </aside>

      <main className="aup-admin-main">
        <header className="aup-admin-head">
          <div>
            <p className="au-overline">Aurel Dental · Administration</p>
            <h1 className="au-h1">{SECTIONS.find((s) => s.id === section)?.label}</h1>
          </div>
          <span className="au-badge au-badge--outline"><User size={13} color="#A68D6D" aria-hidden /> Demo role · Administrator</span>
        </header>
        {notice && <p className="aup-admin-notice" role="status">{notice}</p>}

        {section === "dashboard" && (<>
          <div className="au-grid au-grid--4">
            {[
              { icon: CalendarDays, color: "#5F7A72", label: "Demo appointments", value: String(appts.length) },
              { icon: Check, color: "#7C8B6F", label: "Confirmed (demo)", value: String(appts.filter((a) => a.status === "Confirmed").length) },
              { icon: Stethoscope, color: "#B08D57", label: "Specialist frames", value: String(DOCTORS.length) },
              { icon: BookOpen, color: "#8A6D8C", label: "Journal articles", value: String(ARTICLES.length) },
            ].map((x) => (
              <article key={x.label} className="au-card">
                <span className="au-icon-box" style={{ color: x.color, background: `${x.color}1f`, borderColor: `${x.color}66` }}>
                  <x.icon size={22} aria-hidden /></span>
                <p className="aup-admin-stat">{x.value}</p><p>{x.label}</p>
              </article>))}
          </div>
          <article className="au-card" style={{ marginTop: 24 }}>
            <h2 className="au-h3"><BarChart3 size={20} color="#A68D6D" aria-hidden /> Analytics (demo)</h2>
            <p>Appointment status mix from fictional records. Real analytics connect only with a secured backend.</p>
            <div className="aup-bars" aria-hidden>
              {["Confirmed", "Pending", "Completed", "Cancelled"].map((st) => {
                const n = appts.filter((a) => a.status === st).length;
                return (
                  <div key={st}><span>{st}</span>
                    <i style={{ width: `${Math.max(6, (n / Math.max(1, appts.length)) * 100)}%` }} /><b>{n}</b></div>);
              })}
            </div>
          </article>
        </>)}

        {section === "appointments" && (<>
          <div className="aup-admin-tools">
            <label className="aup-search"><Search size={16} color="#A68D6D" aria-hidden />
              <input type="search" value={query} placeholder="Search demo appointments…"
                aria-label="Search appointments"
                onChange={(e) => { setQuery(e.target.value); setPage(0); }} /></label>
            <div className="aup-filters" role="tablist" aria-label="Status filter">
              {["All", "Confirmed", "Pending", "Completed", "Cancelled"].map((st) => (
                <button key={st} type="button" role="tab" aria-selected={statusFilter === st}
                  className={statusFilter === st ? "is-active" : ""}
                  onClick={() => { setStatusFilter(st); setPage(0); }}>{st}</button>))}
            </div>
          </div>
          <div className="au-table-scroll aup-admin-table">
            <table className="au-token-table">
              <thead><tr><th>Patient (demo)</th><th>Service</th><th>Doctor</th><th>When</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {pageItems.map((a) => (
                  <tr key={a.id}>
                    <td><b>{a.patient}</b></td><td>{a.service}</td><td>{a.doctor}</td><td>{a.when}</td>
                    <td><span className={`aup-status aup-status--${a.status.toLowerCase()}`}>{a.status}</span></td>
                    <td className="aup-admin-actions">
                      <button type="button" onClick={() => act(a.id, "Confirmed")} aria-label={`Confirm ${a.patient}`}>
                        <Check size={15} aria-hidden /></button>
                      <button type="button" onClick={() => act(a.id, "Cancelled")} aria-label={`Cancel ${a.patient}`}>
                        <X size={15} aria-hidden /></button>
                      <button type="button" aria-label={`Delete ${a.patient}`}
                        onClick={() => { setAppts((xs) => xs.filter((x) => x.id !== a.id)); setNotice("Demo record removed locally."); }}>
                        <Trash2 size={15} aria-hidden /></button>
                    </td>
                  </tr>))}
                {pageItems.length === 0 && <tr><td colSpan={6}>No demo appointments match.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="aup-pagination">
            <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
            <span>Page {page + 1} of {pages}</span>
            <button type="button" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        </>)}

        {section === "doctors" && (
          <div className="au-grid au-grid--3">
            {DOCTORS.map((d) => (
              <article key={d.slug} className="au-card au-doctor">
                <div className="au-doctor-photo"><img className="auh-doctor-img" src={d.img} alt={d.alt} loading="lazy" /></div>
                <div className="au-doctor-body">
                  <h2 className="au-h3">{d.role}</h2><p>{d.note}</p>
                  <p className="au-caption">Demo frame — verified profile managed here in production.</p>
                  <a className="au-btn au-btn--text" href={`/doctors/${d.slug}`}>View public profile</a>
                </div>
              </article>))}
          </div>)}

        {section === "services" && (
          <div className="au-table-scroll aup-admin-table"><table className="au-token-table">
            <thead><tr><th>Service</th><th>Group</th><th>Route</th><th>Status</th></tr></thead>
            <tbody>{SERVICES.map((s) => (
              <tr key={s.slug}><td><s.icon size={16} color={s.color} aria-hidden /> <b>{s.name}</b></td>
                <td>{s.tag}</td><td><code>/services/{s.slug}</code></td>
                <td><span className="aup-status aup-status--confirmed">Published (demo)</span></td></tr>))}
            </tbody></table></div>)}

        {section === "articles" && (
          <div className="au-table-scroll aup-admin-table"><table className="au-token-table">
            <thead><tr><th>Article</th><th>Category</th><th>Read</th><th>Status</th></tr></thead>
            <tbody>{ARTICLES.map((a) => (
              <tr key={a.slug}><td><a.icon size={16} color={a.color} aria-hidden /> <b>{a.title}</b></td>
                <td>{a.category}</td><td>{a.minutes} min</td>
                <td><span className="aup-status aup-status--pending">Demo article</span></td></tr>))}
            </tbody></table></div>)}

        {section === "reviews" && (
          <article className="au-card">
            <span className="au-icon-box" style={{ color: "#C19A3D", background: "#C19A3D1f", borderColor: "#C19A3D66" }}>
              <Star size={22} aria-hidden /></span>
            <h2 className="au-h3">Review moderation</h2>
            <p>No reviews exist yet, and none are invented. In production, verified patient
              reviews arrive here for moderation before publication — with source labels and consent.</p>
            <p className="au-caption">Queue: empty (honest state).</p>
          </article>)}

        {section === "settings" && (
          <form className="aup-form" onSubmit={(e) => { e.preventDefault(); setNotice("Demo settings updated locally only."); }}>
            <label className="au-field"><span className="au-label">Clinic name</span>
              <input className="au-input" value={settings.name}
                onChange={(e) => setSettings({ ...settings, name: e.target.value })} /></label>
            <label className="aup-check">
              <input type="checkbox" checked={settings.demo}
                onChange={(e) => setSettings({ ...settings, demo: e.target.checked })} />
              Demo mode (fictional data, no server)</label>
            <label className="aup-check">
              <input type="checkbox" checked={settings.reviews}
                onChange={(e) => setSettings({ ...settings, reviews: e.target.checked })} />
              Accept review submissions (production, after verification flow)</label>
            <p className="au-caption">Contact details, hours and roles are configured here in production —
              never invented on the public site.</p>
            <button className="au-btn au-btn--primary" type="submit">Save Demo Settings</button>
          </form>)}
      </main>
    </div>
  );
}
