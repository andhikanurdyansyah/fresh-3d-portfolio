import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { defaultContent, PortfolioContent } from "../data/portfolioContent";
import { usePortfolioContent } from "../context/PortfolioContentProvider";
import UploadField from "./UploadField";
import "./AdminStudio.css";

type SectionId = "site" | "branding" | "analytics" | "identity" | "about" | "services" | "career" | "projects" | "education" | "certifications" | "contact" | "links" | "uploads" | "publish";

type TextPath = readonly (string | number)[];

const sections: { id: SectionId; label: string; kicker: string }[] = [
  { id: "site", label: "Site & SEO", kicker: "Title, meta, language" },
  { id: "branding", label: "Branding", kicker: "Favicon, OG image, colors" },
  { id: "analytics", label: "Analytics", kicker: "GA / Plausible" },
  { id: "identity", label: "Identity", kicker: "Hero system" },
  { id: "about", label: "About", kicker: "Narrative" },
  { id: "services", label: "Services", kicker: "Capabilities" },
  { id: "career", label: "Career", kicker: "Timeline" },
  { id: "projects", label: "Projects", kicker: "Showcase" },
  { id: "education", label: "Education", kicker: "Academic" },
  { id: "certifications", label: "Certifications", kicker: "Proof" },
  { id: "contact", label: "Contact", kicker: "Conversion" },
  { id: "links", label: "Links", kicker: "Contact graph" },
  { id: "uploads", label: "Uploads", kicker: "Media settings" },
];

const cloneContent = (content: PortfolioContent): PortfolioContent => JSON.parse(JSON.stringify(content));

const helperCopy: Record<SectionId, { title: string; points: string[] }> = {
  site: { title: "Site & SEO guide", points: ["Site title appears in browser tab and Google search results.", "Description shows under the title in Google. Keep it under 160 chars.", "Keywords help internal search; not used by Google ranking but harmless.", "Canonical URL is your live website address (https://...). Set this for share previews.", "Language tells screen readers and search engines (use 'en' or 'id')."] },
  branding: { title: "Branding guide", points: ["Favicon is the small icon in the browser tab. Use a square 512x512 PNG for best quality.", "Apple touch icon is used when someone saves your site to iPhone home screen.", "OG image (1200x630) shows when your link is shared to WhatsApp, LinkedIn, Twitter.", "Theme color tints the mobile browser address bar to your brand.", "Accent color is the highlight color across the site."] },
  analytics: { title: "Analytics guide", points: ["Google Analytics ID looks like G-XXXXXXX. Get it from analytics.google.com.", "Plausible domain is a privacy-friendly alternative. Just enter your domain (e.g. example.com).", "Leave empty if you do not want any tracking. Both can be used together."] },
  identity: { title: "Hero identity guide", points: ["Keep the name short enough to breathe on mobile.", "Use resume upload in Uploads tab; keep nav label concise.", "Role words should be 1–2 words so the kinetic hero stays readable."] },
  about: { title: "Narrative guide", points: ["Write outcome-first, not biography-first.", "Mention enterprise infrastructure, security, cloud, and leadership only if backed by experience.", "Keep paragraph under 90 words for mobile readability."] },
  services: { title: "Capability guide", points: ["Each card should describe a monetizable offer.", "Use concrete outcomes: deployment, audit, automation, security hardening.", "Tags should be short: Cloud, DevOps, Security, Automation."] },
  career: { title: "Career guide", points: ["Lead with impact, then stack/scope.", "Avoid long paragraphs; 2–3 lines per milestone is enough.", "Use organization names exactly as client/recruiter expects."] },
  projects: { title: "Project guide", points: ["Use screenshots that show product outcome, not generic thumbnails.", "Category should explain buyer value.", "Link can point to case study, repo, demo, or credential."] },
  education: { title: "Education guide", points: ["Use institution logo, period, and 2 proof bullets.", "Keep tags to 2–4 items.", "If logo is missing, upload it from the card itself."] },
  certifications: { title: "Certification guide", points: ["Badge image + credential URL is the proof pair.", "Categories help scanning: Security, Cloud, Data, Networking.", "Keep all 35+ certs, but strongest ones should appear first."] },
  contact: { title: "Contact guide", points: ["Make CTA specific: cloud, automation, DevOps, or security support.", "Email should be direct and professional.", "Calendly is optional; mailto CTA is enough for now."] },
  links: { title: "Links guide", points: ["Social graph drives footer and floating icons.", "Prefer LinkedIn/GitHub first.", "Footer credit and year are edited here."] },
  uploads: { title: "Upload guide", points: ["Cloudinary cloud name and unsigned preset are public-safe.", "Never enter API secret here.", "Use Upload for resume PDF, project images, education logos, and certification badges."] },
  publish: { title: "Publish guide", points: ["Save persists to browser localStorage.", "Export JSON before major changes.", "Backend auth is the next step for permanent shared edits."] },
};
const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

function setAtPath<T>(source: T, path: TextPath, value: unknown): T {
  const next: any = Array.isArray(source) ? [...(source as any)] : { ...(source as any) };
  let cursor = next;
  for (let i = 0; i < path.length - 1; i += 1) {
    const key = path[i];
    const existing = cursor[key];
    cursor[key] = Array.isArray(existing) ? [...existing] : { ...existing };
    cursor = cursor[key];
  }
  cursor[path[path.length - 1]] = value;
  return next;
}

const Field = ({ label, value, onChange, placeholder, multiline = false }: {
  label: string; value: string; onChange: (value: string) => void; placeholder?: string; multiline?: boolean;
}) => (
  <label className="admin-field">
    <span>{label}</span>
    {multiline ? (
      <textarea value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} rows={5} />
    ) : (
      <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    )}
  </label>
);

const SectionHeader = ({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) => (
  <header className="admin-section-header">
    <p>{eyebrow}</p>
    <h2>{title}</h2>
    <span>{copy}</span>
  </header>
);

const HelpTip = ({ children }: { children: string }) => <p className="admin-helptext">{children}</p>;

const SeoPreview = ({ title, description, url }: { title: string; description: string; url: string }) => (
  <div className="admin-seo-preview">
    <span>{url || "https://your-domain.com"}</span>
    <strong>{title || "Your website title"}</strong>
    <p>{description || "A short website description will appear here in Google and social previews."}</p>
  </div>
);

export default function AdminStudio() {
  const { content, updateContent, resetContent, exportContent, importContent } = usePortfolioContent();
  const [draft, setDraft] = useState<PortfolioContent>(() => cloneContent(content));
  const [active, setActive] = useState<SectionId>("identity");
  const [importText, setImportText] = useState("");
  const [notice, setNotice] = useState("Ready");
  const [helperOpen, setHelperOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [wizardOpen, setWizardOpen] = useState<boolean>(() => {
    try { return localStorage.getItem("portfolio-wizard-done") !== "1"; } catch { return false; }
  });
  const [wizardStep, setWizardStep] = useState(0);
  const closeWizard = () => {
    try { localStorage.setItem("portfolio-wizard-done", "1"); } catch {}
    setWizardOpen(false);
  };

  useEffect(() => setDraft(cloneContent(content)), [content]);

  useEffect(() => {
    document.body.classList.add("admin-active");
    return () => document.body.classList.remove("admin-active");
  }, []);

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(content), [draft, content]);
  const stats = useMemo(() => {
    const required = [draft.site.title, draft.site.description, draft.branding.themeColor, draft.identity.firstName, draft.identity.lastName, draft.about.paragraph, draft.work.heading, draft.contact.connectLinkUrl];
    const filled = required.filter((v) => v.trim().length > 0).length;
    const totalItems = draft.services.cards.length + draft.career.entries.length + draft.work.projects.length + draft.contact.education.length + draft.contact.socials.length + draft.education.items.length + draft.certifications.items.length;
    return { completeness: Math.round((filled / required.length) * 100), totalItems };
  }, [draft]);

  const wizardSteps = [
    { title: "Set up your website basics", copy: "Add the name people see in Google, choose your website address, and pick a language. Takes about 2 minutes — you can change this anytime.", section: "site" as SectionId },
    { title: "Add your brand look", copy: "Upload a small icon (favicon) for the browser tab and a share image so links look professional on WhatsApp, LinkedIn, and Twitter.", section: "branding" as SectionId },
    { title: "Make the homepage yours", copy: "Edit your name, role, and resume so visitors see you, not the template.", section: "identity" as SectionId },
    { title: "Show your proof", copy: "Review projects, certifications, and contact details before sharing your site.", section: "certifications" as SectionId },
  ];

  const patchDraft = (path: TextPath, value: unknown) => setDraft((prev) => setAtPath(prev, path, value));
  const text = (path: TextPath) => (value: string) => patchDraft(path, value);

  const addService = () => patchDraft(["services", "cards"], [...draft.services.cards, { id: uid("svc"), title: "NEW SERVICE", subtitle: "Premium capability", description: "Describe the offer and outcome.", tags: ["Strategy", "Build"] }]);
  const addCareer = () => patchDraft(["career", "entries"], [...draft.career.entries, { id: uid("career"), role: "Role", org: "Organization", period: "YYYY", description: "Impact and scope." }]);
  const addProject = () => patchDraft(["work", "projects"], [...draft.work.projects, { id: uid("proj"), title: "Project", category: "Category", tools: "Stack and tools", image: "/images/project.png", link: "https://" }]);
  const addEducation = () => patchDraft(["contact", "education"], [...draft.contact.education, { id: uid("edu"), text: "Degree, Institution — Year" }]);
  const addEducationItem = () => patchDraft(["education", "items"], [...draft.education.items, { id: uid("edu-item"), title: "New program", institution: "Institution", location: "", period: "", description: "", bullets: [], tags: [], image: "", linkLabel: "", linkUrl: "" }]);
  const addCertification = () => patchDraft(["certifications", "items"], [...draft.certifications.items, { id: uid("cert"), title: "New certification", issuer: "Issuer", issuedAt: "", category: "", image: "", credentialUrl: "" }]);
  const addSocial = () => patchDraft(["contact", "socials"], [...draft.contact.socials, { id: uid("soc"), label: "Network", url: "https://" }]);
  const addSocialIcon = () => patchDraft(["socialIcons"], [...draft.socialIcons, { id: uid("si"), label: "Network", url: "https://" }]);

  const removeAt = (path: TextPath, list: unknown[], index: number) => patchDraft(path, list.filter((_, i) => i !== index));

  const save = () => { updateContent(draft); setNotice("Saved to local portfolio storage"); };
  const resetAll = () => { resetContent(); setDraft(cloneContent(defaultContent)); setNotice("Reset to defaults"); };
  const doExport = async () => { const data = exportContent(); await navigator.clipboard?.writeText(data); setNotice("Export JSON copied to clipboard"); };
  const doImport = () => { const ok = importContent(importText); setNotice(ok ? "Imported JSON and saved" : "Import failed: invalid JSON"); if (ok) setImportText(""); };

  return (
    <main className="admin-studio">
      <div className="admin-bg" aria-hidden="true" />
      <header className="admin-topbar">
        <a className="admin-brand" href="#/"><span>{draft.identity.logo || "AM"}</span><strong>Admin Studio</strong></a>
        <div className="admin-save-cluster">
          <span className={dirty ? "admin-status is-dirty" : "admin-status"}>{dirty ? "Unsaved" : "Saved"}</span><button className="admin-button admin-button-ghost admin-help-trigger" onClick={() => setHelperOpen(true)}>Help</button>
          <button className="admin-button admin-button-ghost" onClick={() => setDraft(cloneContent(content))} disabled={!dirty}>Discard</button>
          <button className="admin-button admin-button-primary" onClick={save} disabled={!dirty}>Save changes</button>
        </div>
      </header>

      <div className="admin-shell">
        <nav className="admin-rail" aria-label="Admin sections">
          {sections.map((s) => <button key={s.id} className={active === s.id ? "is-active" : ""} onClick={() => { setActive(s.id); setEditorOpen(true); }}><span>{s.label}</span><small>{s.kicker}</small></button>)}
        </nav>

        <div className="admin-quick-grid" aria-label="Content stats">
          <div className="admin-quick-tile"><span>Certifications</span><strong>{draft.certifications.items.length}</strong><small>credential badges live</small></div>
          <div className="admin-quick-tile"><span>Education</span><strong>{draft.education.items.length}</strong><small>academic programs</small></div>
          <div className="admin-quick-tile"><span>Projects</span><strong>{draft.work.projects.length}</strong><small>showcase pieces</small></div>
          <div className="admin-quick-tile"><span>Capabilities</span><strong>{draft.services.cards.length}</strong><small>service offers</small></div>
        </div>

        {editorOpen && (
        <div className="admin-section-backdrop" role="presentation" onClick={() => setEditorOpen(false)}>
          <section className="admin-editor admin-section-modal" aria-live="polite" role="dialog" aria-modal="true" aria-labelledby="admin-section-title" onClick={(e) => e.stopPropagation()}>
            <div className="admin-section-modal-bar">
              <div>
                <p>Editing section</p>
                <h2 id="admin-section-title">{sections.find((s) => s.id === active)?.label}</h2>
              </div>
              <button className="admin-icon-button" onClick={() => setEditorOpen(false)} aria-label="Close editor">×</button>
            </div>
          {active === "site" && <div className="admin-panel"><SectionHeader eyebrow="Discoverability" title="Site & SEO" copy="What people see in the browser tab, Google search, and link previews." /><Field label="Site title (browser tab + Google)" value={draft.site.title} onChange={text(["site", "title"])} placeholder="Your Name — What You Do" /><HelpTip>This is the headline of your whole website. Keep it clear and under ~60 characters.</HelpTip><Field label="Meta description" value={draft.site.description} onChange={text(["site", "description"])} placeholder="One sentence about who you are and what you offer." multiline /><HelpTip>Shows under the title in Google. Aim for 120–160 characters.</HelpTip><div className="admin-grid two"><Field label="Canonical URL (live address)" value={draft.site.canonicalUrl} onChange={text(["site", "canonicalUrl"])} placeholder="https://your-domain.com" /><Field label="Language code" value={draft.site.language} onChange={text(["site", "language"])} placeholder="en or id" /></div><Field label="Keywords (comma separated)" value={draft.site.keywords} onChange={text(["site", "keywords"])} placeholder="portfolio, devops, cloud" /><Field label="Author / brand name" value={draft.site.author} onChange={text(["site", "author"])} placeholder="Your Name" /><SeoPreview title={draft.site.title} description={draft.site.description} url={draft.site.canonicalUrl} /></div>}

          {active === "branding" && <div className="admin-panel"><SectionHeader eyebrow="Visual identity" title="Branding" copy="Favicon, share image, and brand colors. No code needed — just upload." /><UploadField label="Favicon (browser tab icon)" value={draft.branding.faviconUrl} config={draft.uploadConfig} onChange={text(["branding", "faviconUrl"])} hint="Square PNG, 512×512 recommended." /><UploadField label="Apple touch icon (iPhone home screen)" value={draft.branding.appleTouchIconUrl} config={draft.uploadConfig} onChange={text(["branding", "appleTouchIconUrl"])} hint="Square PNG, 180×180+. Falls back to favicon if empty." /><UploadField label="Share image / OG image" value={draft.branding.ogImageUrl} config={draft.uploadConfig} onChange={text(["branding", "ogImageUrl"])} hint="1200×630 — shown on WhatsApp, LinkedIn, Twitter when shared." /><div className="admin-grid two"><label className="admin-field"><span>Theme color (mobile address bar)</span><input type="color" value={draft.branding.themeColor} onChange={(e) => patchDraft(["branding", "themeColor"], e.target.value)} /></label><label className="admin-field"><span>Accent color (site highlight)</span><input type="color" value={draft.branding.accentColor} onChange={(e) => patchDraft(["branding", "accentColor"], e.target.value)} /></label></div></div>}

          {active === "analytics" && <div className="admin-panel"><SectionHeader eyebrow="Measurement" title="Analytics" copy="Optional. Track visitors. Leave empty for zero tracking." /><Field label="Google Analytics ID" value={draft.analytics.googleAnalyticsId} onChange={text(["analytics", "googleAnalyticsId"])} placeholder="G-XXXXXXXXXX" /><HelpTip>Get this from analytics.google.com → Admin → Data Streams. Looks like G-ABC123.</HelpTip><Field label="Plausible domain" value={draft.analytics.plausibleDomain} onChange={text(["analytics", "plausibleDomain"])} placeholder="your-domain.com" /><HelpTip>Privacy-friendly alternative. Just your bare domain, no https://.</HelpTip></div>}

          {active === "identity" && <div className="admin-panel"><SectionHeader eyebrow="Hero identity" title="Shape the cinematic hero" copy="Control the top navigation, name lockup, role words, resume path, and marquee signals." />
            <div className="admin-grid two"><Field label="Logo mark" value={draft.identity.logo} onChange={text(["identity", "logo"])} /><Field label="Greeting" value={draft.identity.greeting} onChange={text(["identity", "greeting"])} /><Field label="First name" value={draft.identity.firstName} onChange={text(["identity", "firstName"])} /><Field label="Last name" value={draft.identity.lastName} onChange={text(["identity", "lastName"])} /><Field label="Role prefix" value={draft.identity.rolePrefix} onChange={text(["identity", "rolePrefix"])} /><Field label="Role word A" value={draft.identity.roleWordA} onChange={text(["identity", "roleWordA"])} /><Field label="Role word B" value={draft.identity.roleWordB} onChange={text(["identity", "roleWordB"])} /><Field label="Resume path" value={draft.identity.resumePath} onChange={text(["identity", "resumePath"])} /><Field label="Nav connect label" value={draft.identity.navConnectLabel} onChange={text(["identity", "navConnectLabel"])} /><Field label="Nav connect URL" value={draft.identity.navConnectUrl} onChange={text(["identity", "navConnectUrl"])} /></div>
            <Field label="Marquee words (comma separated)" value={draft.identity.marqueeWords.join(", ")} onChange={(v) => patchDraft(["identity", "marqueeWords"], v.split(",").map((x) => x.trim()).filter(Boolean))} />
          </div>}

          {active === "about" && <div className="admin-panel"><SectionHeader eyebrow="Narrative" title="Tune the founder narrative" copy="Keep it sharp, specific, and executive-grade." /><Field label="Section title" value={draft.about.title} onChange={text(["about", "title"])} /><Field label="About paragraph" value={draft.about.paragraph} onChange={text(["about", "paragraph"])} multiline /></div>}

          {active === "services" && <div className="admin-panel"><SectionHeader eyebrow="Capability atelier" title="Capability cards" copy="No tables: each offer is edited as a bento card with tags." /><div className="admin-grid two"><Field label="Title top" value={draft.services.sectionTitleTop} onChange={text(["services", "sectionTitleTop"])} /><Field label="Title bottom" value={draft.services.sectionTitleBottom} onChange={text(["services", "sectionTitleBottom"])} /></div>{draft.services.cards.map((card, i) => <article className="admin-item" key={card.id}><div className="admin-item-head"><strong>{card.title || "Untitled capability"}</strong><button onClick={() => removeAt(["services", "cards"], draft.services.cards, i)}>Remove</button></div><div className="admin-grid two"><Field label="Title" value={card.title} onChange={text(["services", "cards", i, "title"])} /><Field label="Subtitle" value={card.subtitle} onChange={text(["services", "cards", i, "subtitle"])} /></div><Field label="Description" value={card.description} onChange={text(["services", "cards", i, "description"])} multiline /><Field label="Tags (comma separated)" value={card.tags.join(", ")} onChange={(v) => patchDraft(["services", "cards", i, "tags"], v.split(",").map((x) => x.trim()).filter(Boolean))} /></article>)}<button className="admin-add" onClick={addService}>Create capability</button></div>}

          {active === "career" && <div className="admin-panel"><SectionHeader eyebrow="Timeline editor" title="Experience timeline" copy="Edit career milestones as premium timeline cards." /><div className="admin-grid two"><Field label="Heading line 1" value={draft.career.headingLine1} onChange={text(["career", "headingLine1"])} /><Field label="Heading line 2" value={draft.career.headingLine2} onChange={text(["career", "headingLine2"])} /></div>{draft.career.entries.map((entry, i) => <article className="admin-item" key={entry.id}><div className="admin-item-head"><strong>{entry.role || "Career milestone"}</strong><button onClick={() => removeAt(["career", "entries"], draft.career.entries, i)}>Remove</button></div><div className="admin-grid three"><Field label="Role" value={entry.role} onChange={text(["career", "entries", i, "role"])} /><Field label="Organization" value={entry.org} onChange={text(["career", "entries", i, "org"])} /><Field label="Period" value={entry.period} onChange={text(["career", "entries", i, "period"])} /></div><Field label="Description" value={entry.description} onChange={text(["career", "entries", i, "description"])} multiline /></article>)}<button className="admin-add" onClick={addCareer}>Add milestone</button></div>}

          {active === "projects" && <div className="admin-panel"><SectionHeader eyebrow="Showcase board" title="Portfolio showcase" copy="Curate high-signal project cards with image paths and destination links." /><Field label="Work heading" value={draft.work.heading} onChange={text(["work", "heading"])} />{draft.work.projects.map((p, i) => <article className="admin-item" key={p.id}><div className="admin-item-head"><strong>{p.title || "Untitled project"}</strong><button onClick={() => removeAt(["work", "projects"], draft.work.projects, i)}>Remove</button></div><div className="admin-grid two"><Field label="Title" value={p.title} onChange={text(["work", "projects", i, "title"])} /><Field label="Category" value={p.category} onChange={text(["work", "projects", i, "category"])} /><Field label="Tools" value={p.tools} onChange={text(["work", "projects", i, "tools"])} /><Field label="Image path" value={p.image} onChange={text(["work", "projects", i, "image"])} /><Field label="Link" value={p.link} onChange={text(["work", "projects", i, "link"])} /></div></article>)}<button className="admin-add" onClick={addProject}>Add showcase piece</button></div>}

          {active === "links" && <div className="admin-panel"><SectionHeader eyebrow="Connection graph" title="Contact and social graph" copy="Manage contact CTA, education cards, footer credit, and social links." /><div className="admin-grid two"><Field label="Contact title" value={draft.contact.title} onChange={text(["contact", "title"])} /><Field label="Connect label" value={draft.contact.connectLabel} onChange={text(["contact", "connectLabel"])} /><Field label="Connect link text" value={draft.contact.connectLinkText} onChange={text(["contact", "connectLinkText"])} /><Field label="Connect URL" value={draft.contact.connectLinkUrl} onChange={text(["contact", "connectLinkUrl"])} /><Field label="Education label" value={draft.contact.educationLabel} onChange={text(["contact", "educationLabel"])} /><Field label="Social label" value={draft.contact.socialLabel} onChange={text(["contact", "socialLabel"])} /><Field label="Footer credit" value={draft.contact.footerCredit} onChange={text(["contact", "footerCredit"])} /><Field label="Footer year" value={draft.contact.footerYear} onChange={text(["contact", "footerYear"])} /></div><h3>Education</h3>{draft.contact.education.map((e, i) => <article className="admin-row" key={e.id}><Field label={`Education ${i + 1}`} value={e.text} onChange={text(["contact", "education", i, "text"])} /><button onClick={() => removeAt(["contact", "education"], draft.contact.education, i)}>Remove</button></article>)}<button className="admin-add" onClick={addEducation}>Add education note</button><h3>Contact socials</h3>{draft.contact.socials.map((s, i) => <article className="admin-row" key={s.id}><Field label="Label" value={s.label} onChange={text(["contact", "socials", i, "label"])} /><Field label="URL" value={s.url} onChange={text(["contact", "socials", i, "url"])} /><button onClick={() => removeAt(["contact", "socials"], draft.contact.socials, i)}>Remove</button></article>)}<button className="admin-add" onClick={addSocial}>Add contact channel</button><h3>Floating social icons</h3>{draft.socialIcons.map((s, i) => <article className="admin-row" key={s.id}><Field label="Label" value={s.label} onChange={text(["socialIcons", i, "label"])} /><Field label="URL" value={s.url} onChange={text(["socialIcons", i, "url"])} /><button onClick={() => removeAt(["socialIcons"], draft.socialIcons, i)}>Remove</button></article>)}<button className="admin-add" onClick={addSocialIcon}>Add floating link</button></div>}


          {active === "education" && <div className="admin-panel"><SectionHeader eyebrow="Academic proof" title="Education section" copy="Turn education into rich timeline cards with logos, tags, links, and bullet proof points." /><div className="admin-grid two"><Field label="Eyebrow" value={draft.education.eyebrow} onChange={text(["education", "eyebrow"])} /><Field label="Heading" value={draft.education.heading} onChange={text(["education", "heading"])} /></div><Field label="Intro" value={draft.education.intro} onChange={text(["education", "intro"])} multiline />{draft.education.items.map((item, i) => <article className="admin-item" key={item.id}><div className="admin-item-head"><strong>{item.title || "Education program"}</strong><button onClick={() => removeAt(["education", "items"], draft.education.items, i)}>Remove</button></div><UploadField label="Logo / cover" value={item.image} config={draft.uploadConfig} onChange={text(["education", "items", i, "image"])} /><div className="admin-grid two"><Field label="Title" value={item.title} onChange={text(["education", "items", i, "title"])} /><Field label="Institution" value={item.institution} onChange={text(["education", "items", i, "institution"])} /><Field label="Location" value={item.location} onChange={text(["education", "items", i, "location"])} /><Field label="Period" value={item.period} onChange={text(["education", "items", i, "period"])} /><Field label="Link label" value={item.linkLabel} onChange={text(["education", "items", i, "linkLabel"])} /><Field label="Link URL" value={item.linkUrl} onChange={text(["education", "items", i, "linkUrl"])} /></div><Field label="Description" value={item.description} onChange={text(["education", "items", i, "description"])} multiline /><Field label="Bullets (one per line)" value={item.bullets.join("\n")} onChange={(v) => patchDraft(["education", "items", i, "bullets"], v.split("\n").map((x) => x.trim()).filter(Boolean))} multiline /><Field label="Tags (comma separated)" value={item.tags.join(", ")} onChange={(v) => patchDraft(["education", "items", i, "tags"], v.split(",").map((x) => x.trim()).filter(Boolean))} /></article>)}<button className="admin-add" onClick={addEducationItem}>Add education card</button></div>}

          {active === "certifications" && <div className="admin-panel"><SectionHeader eyebrow="Credential proof" title="Certification library" copy="Manage credential badges, issuers, dates, categories, and public verification links." /><div className="admin-grid two"><Field label="Eyebrow" value={draft.certifications.eyebrow} onChange={text(["certifications", "eyebrow"])} /><Field label="Heading" value={draft.certifications.heading} onChange={text(["certifications", "heading"])} /></div><Field label="Intro" value={draft.certifications.intro} onChange={text(["certifications", "intro"])} multiline />{draft.certifications.items.map((cert, i) => <article className="admin-item" key={cert.id}><div className="admin-item-head"><strong>{cert.title || "Certification"}</strong><button onClick={() => removeAt(["certifications", "items"], draft.certifications.items, i)}>Remove</button></div><UploadField label="Badge image" value={cert.image} config={draft.uploadConfig} onChange={text(["certifications", "items", i, "image"])} /><div className="admin-grid two"><Field label="Title" value={cert.title} onChange={text(["certifications", "items", i, "title"])} /><Field label="Issuer" value={cert.issuer} onChange={text(["certifications", "items", i, "issuer"])} /><Field label="Issued at" value={cert.issuedAt} onChange={text(["certifications", "items", i, "issuedAt"])} /><Field label="Category" value={cert.category} onChange={text(["certifications", "items", i, "category"])} /><Field label="Credential URL" value={cert.credentialUrl} onChange={text(["certifications", "items", i, "credentialUrl"])} /></div></article>)}<button className="admin-add" onClick={addCertification}>Add certification</button></div>}

          {active === "contact" && <div className="admin-panel"><SectionHeader eyebrow="Conversion" title="Contact section" copy="Edit the public CTA section for leads, calls, and project conversations." /><div className="admin-grid two"><Field label="Eyebrow" value={draft.contactSection.eyebrow} onChange={text(["contactSection", "eyebrow"])} /><Field label="Heading" value={draft.contactSection.heading} onChange={text(["contactSection", "heading"])} /><Field label="Email" value={draft.contactSection.email} onChange={text(["contactSection", "email"])} /><Field label="Phone" value={draft.contactSection.phone} onChange={text(["contactSection", "phone"])} /><Field label="Location" value={draft.contactSection.location} onChange={text(["contactSection", "location"])} /><Field label="Calendly URL" value={draft.contactSection.calendlyUrl} onChange={text(["contactSection", "calendlyUrl"])} /><Field label="Primary CTA label" value={draft.contactSection.primaryCtaLabel} onChange={text(["contactSection", "primaryCtaLabel"])} /><Field label="Primary CTA URL" value={draft.contactSection.primaryCtaUrl} onChange={text(["contactSection", "primaryCtaUrl"])} /></div><Field label="Copy" value={draft.contactSection.copy} onChange={text(["contactSection", "copy"])} multiline /></div>}

          {active === "uploads" && <div className="admin-panel"><SectionHeader eyebrow="Media settings" title="Cloudinary uploads" copy="Configure unsigned Cloudinary uploads for resume PDFs, project images, education logos, and certification badges." /><div className="admin-grid two"><Field label="Cloudinary cloud name" value={draft.uploadConfig.cloudName} onChange={text(["uploadConfig", "cloudName"])} placeholder="example: dxab12cyz" /><Field label="Unsigned upload preset" value={draft.uploadConfig.uploadPreset} onChange={text(["uploadConfig", "uploadPreset"])} placeholder="example: portfolio_unsigned" /><Field label="Folder" value={draft.uploadConfig.folder} onChange={text(["uploadConfig", "folder"])} placeholder="portfolio" /></div><p className="admin-upload-note">Use an UNSIGNED upload preset only. Never put API secret in this frontend. Cloudinary free tier is enough for portfolio assets.</p><UploadField label="Resume PDF" accept="application/pdf,.pdf" value={draft.identity.resumePath} config={draft.uploadConfig} onChange={text(["identity", "resumePath"])} /><h3>Project media</h3>{draft.work.projects.map((project, i) => <article className="admin-item" key={project.id}><div className="admin-item-head"><strong>{project.title || "Project media"}</strong></div><UploadField label="Project image" value={project.image} config={draft.uploadConfig} onChange={text(["work", "projects", i, "image"])} /></article>)}</div>}

          {active === "publish" && <div className="admin-panel"><SectionHeader eyebrow="Content release" title="Export, import, reset" copy="Persist content locally, copy JSON for backup, or import a curated content payload." /><div className="admin-publish-actions"><button className="admin-button admin-button-primary" onClick={save}>Save current draft</button><button className="admin-button" onClick={doExport}>Copy export JSON</button><button className="admin-button admin-danger" onClick={resetAll}>Reset defaults</button></div><label className="admin-field"><span>Import JSON</span><textarea value={importText} onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setImportText(e.target.value)} rows={10} placeholder="Paste exported portfolio JSON here" /></label><button className="admin-add" onClick={doImport} disabled={!importText.trim()}>Import and save</button></div>}
          </section>
        </div>
        )}

        <aside className="admin-inspector">
          <div className="admin-preview-card hero"><span>Live preview</span><h2>{draft.identity.firstName} {draft.identity.lastName}</h2><p>{draft.identity.rolePrefix} {draft.identity.roleWordA} / {draft.identity.roleWordB}</p><a href="#/" target="_blank" rel="noreferrer">Open portfolio</a></div>
          <div className="admin-preview-card"><span>Completeness</span><div className="admin-meter"><i style={{ width: `${stats.completeness}%` }} /></div><strong>{stats.completeness}% ready</strong><p>{stats.totalItems} editable content cards across services, career, projects, education and socials.</p></div>
          <div className="admin-preview-card"><span>Active section</span><strong>{sections.find((s) => s.id === active)?.label}</strong><p>{notice}</p></div>
          <div className="admin-preview-card actions"><button onClick={save} disabled={!dirty}>Save current draft</button><button onClick={doExport}>Export JSON</button><button className="admin-button-ghost" onClick={() => { setActive("publish"); setEditorOpen(true); }}>Import / reset</button></div>
        </aside>
      </div>

      {wizardOpen && (
        <div className="admin-dialog-backdrop" role="presentation" onClick={closeWizard}>
          <section className="admin-dialog admin-wizard" role="dialog" aria-modal="true" aria-labelledby="admin-wizard-title" onClick={(e) => e.stopPropagation()}>
            <div className="admin-dialog-head">
              <div>
                <p>{wizardStep === 0 ? "Welcome 👋" : "Setup wizard"}</p>
                <h2 id="admin-wizard-title">{wizardSteps[wizardStep].title}</h2>
              </div>
              <button className="admin-icon-button" onClick={closeWizard} aria-label="Close wizard">×</button>
            </div>
            <p className="admin-wizard-copy">{wizardSteps[wizardStep].copy}</p>
            <p className="admin-wizard-step">Step {wizardStep + 1} of {wizardSteps.length}</p>
            <div className="admin-wizard-dots" aria-label="Wizard progress">
              {wizardSteps.map((_, i) => <span key={i} className={i === wizardStep ? "is-active" : ""} />)}
            </div>
            <div className="admin-wizard-actions">
              {wizardStep > 0 && <button className="admin-button" onClick={() => setWizardStep((s) => Math.max(0, s - 1))}>Back</button>}
              <button className="admin-button admin-button-primary" onClick={() => {
                const step = wizardSteps[wizardStep];
                setActive(step.section);
                setEditorOpen(true);
                if (wizardStep === wizardSteps.length - 1) closeWizard();
                else setWizardStep((s) => s + 1);
              }}>{wizardStep === wizardSteps.length - 1 ? "Start editing" : "Continue"}</button>
            </div>
            <button className="admin-wizard-skip" onClick={closeWizard}>Skip setup for now</button>
          </section>
        </div>
      )}

      {helperOpen && (
        <div className="admin-dialog-backdrop" role="presentation" onClick={() => setHelperOpen(false)}>
          <section className="admin-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-guide-title" onClick={(e) => e.stopPropagation()}>
            <div className="admin-dialog-head">
              <div>
                <p>Studio guide</p>
                <h2 id="admin-guide-title">{helperCopy[active].title}</h2>
              </div>
              <button className="admin-icon-button" onClick={() => setHelperOpen(false)} aria-label="Close guide">×</button>
            </div>
            <ul className="admin-guide-list">
              {helperCopy[active].points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <button className="admin-button admin-button-primary" onClick={() => setHelperOpen(false)}>Got it</button>
          </section>
        </div>
      )}
    </main>
  );
}
