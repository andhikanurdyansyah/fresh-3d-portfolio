// Canonical editable content for the portfolio.
// All previously-hardcoded copy lives here. The admin studio edits this shape
// and persists overrides to localStorage; public components read it via
// usePortfolioContent().

export interface ServiceCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface CareerEntry {
  id: string;
  role: string;
  org: string;
  period: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tools: string;
  image: string;
  link: string;
}

export interface EducationEntry {
  id: string;
  text: string;
}

export interface EducationItem {
  id: string;
  title: string;        // "Bachelor of Computer Science"
  institution: string;  // "Universitas Terbuka"
  location: string;     // "Indonesia"
  period: string;       // "2021 – Present"
  description: string;
  bullets: string[];
  tags: string[];
  image: string;        // logo / cover (uploadable)
  linkLabel: string;    // "Visit UT"
  linkUrl: string;
}

export interface CertificationItem {
  id: string;
  title: string;        // "Cyber Threat Management"
  issuer: string;       // "Cisco Networking Academy"
  issuedAt: string;     // "2023-07"
  category: string;     // "Security" | "Cloud" | ...
  image: string;        // badge (uploadable)
  credentialUrl: string;
}

export interface SocialLink {
  id: string;
  label: string; // GitHub, LinkedIn, YouTube, Instagram
  url: string;
}

export interface UploadConfig {
  cloudName: string;    // Cloudinary cloud name
  uploadPreset: string; // unsigned upload preset
  folder: string;       // optional folder
}

export interface SiteSettings {
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  language: string;
  author: string;
}

export interface BrandingSettings {
  faviconUrl: string;
  appleTouchIconUrl: string;
  ogImageUrl: string;
  themeColor: string;
  accentColor: string;
}

export interface AnalyticsSettings {
  googleAnalyticsId: string;
  plausibleDomain: string;
}

export interface PortfolioContent {
  site: SiteSettings;
  branding: BrandingSettings;
  analytics: AnalyticsSettings;
  identity: {
    logo: string; // "AM"
    greeting: string; // "Hello! I'm"
    firstName: string; // "AKASH"
    lastName: string; // "MALHOTRA"
    rolePrefix: string; // "Co-Founder &"
    roleWordA: string; // "Tech"
    roleWordB: string; // "Business"
    navConnectLabel: string; // "linkedin.com/in/akashrmalhotra"
    navConnectUrl: string;
    resumePath: string; // "/Akash_Malhotra.pdf"
    marqueeWords: string[]; // ["Full Stack Developer", "Software Engineer"]
  };
  about: {
    title: string;
    paragraph: string;
  };
  services: {
    sectionTitleTop: string; // "WHAT"
    sectionTitleBottom: string; // "I DO"
    cards: ServiceCard[];
  };
  career: {
    headingLine1: string; // "My career &"
    headingLine2: string; // "experience"
    entries: CareerEntry[];
  };
  work: {
    heading: string; // "My Work"
    projects: Project[];
  };
  contact: {
    title: string; // "Contact"
    connectLabel: string; // "Connect"
    connectLinkText: string; // "LinkedIn — akashrmalhotra"
    connectLinkUrl: string;
    educationLabel: string; // "Education"
    education: EducationEntry[];
    socialLabel: string; // "Social"
    socials: SocialLink[];
    footerCredit: string; // "Akash Malhotra"
    footerYear: string; // "2026"
  };
  education: {
    eyebrow: string;       // "WHERE I STUDIED"
    heading: string;       // "Education."
    intro: string;
    items: EducationItem[];
  };
  certifications: {
    eyebrow: string;       // "PROFESSIONAL PROOF"
    heading: string;       // "Certifications."
    intro: string;
    items: CertificationItem[];
  };
  contactSection: {
    eyebrow: string;       // "LET'S BUILD"
    heading: string;       // "Contact."
    copy: string;
    email: string;
    phone: string;
    location: string;
    calendlyUrl: string;
    primaryCtaLabel: string;
    primaryCtaUrl: string;
  };
  uploadConfig: UploadConfig;
  socialIcons: SocialLink[];
}

export const defaultContent: PortfolioContent = {
  site: {
    title: "Andhika Nurdyansyah — Infrastructure & Solutions Architecture Lead",
    titleTemplate: "%s | Andhika Nurdyansyah",
    description: "Portfolio of Andhika Nurdyansyah — infrastructure, cloud, DevOps, automation, and security-focused solutions architecture.",
    keywords: "Andhika Nurdyansyah, DevOps, Cloud, Infrastructure, Automation, Cybersecurity, Solutions Architecture",
    canonicalUrl: "https://andhikanurdyansyah.vercel.app",
    language: "en",
    author: "Andhika Nurdyansyah",
  },
  branding: {
    faviconUrl: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780800739/portfolio/branding/rqkswoktsb3bb09yufbg.png",
    appleTouchIconUrl: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780800740/portfolio/branding/ule6nwonkybv0wqm50bh.png",
    ogImageUrl: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780800742/portfolio/branding/uld4bqrxvsflara8ulku.png",
    themeColor: "#050f12",
    accentColor: "#5eead4",
  },
  analytics: {
    googleAnalyticsId: "",
    plausibleDomain: "",
  },
  identity: {
    logo: "AN",
    greeting: "Hello! I'm",
    firstName: "ANDHIKA",
    lastName: "NURDYANSYAH",
    rolePrefix: "Infrastructure &",
    roleWordA: "Cloud",
    roleWordB: "Security",
    navConnectLabel: "linkedin.com/in/andhikanurdyansyah",
    navConnectUrl: "https://www.linkedin.com/in/andhikanurdyansyah/",
    resumePath: "/Akash_Malhotra.pdf",
    marqueeWords: ["Solutions Architect", "Cloud & DevOps", "Network & Security"],
  },
  about: {
    title: "Overview",
    paragraph:
      "I lead enterprise infrastructure and cloud-native architecture initiatives with a strong focus on security, scalability, and operational resilience. I bridge technology and business strategy—designing sustainable systems that drive performance, reliability, and long-term digital growth across financial, telecom, and digital-platform sectors.",
  },
  services: {
    sectionTitleTop: "WHAT",
    sectionTitleBottom: "I DO",
    cards: [
      {
        id: "svc-infra",
        title: "INFRASTRUCTURE ARCHITECTURE",
        subtitle: "Enterprise-Grade Systems Design",
        description:
          "Architecting secure, highly-available infrastructure and solution blueprints for banking, telecom, and digital platforms—from topology to production deployment.",
        tags: ["High availability", "Network segmentation", "Solution blueprinting", "Deployment topology"],
      },
      {
        id: "svc-cloud",
        title: "CLOUD-NATIVE PLATFORMS",
        subtitle: "Scalable, Resilient Operations",
        description:
          "Designing and operating cloud-native platforms on AWS, Azure, GCP, and OpenStack with Kubernetes, Docker, and modern automation.",
        tags: ["AWS", "Azure", "GCP", "Kubernetes", "Docker", "OpenStack"],
      },
      {
        id: "svc-security",
        title: "ENTERPRISE NETWORK & SECURITY",
        subtitle: "Zero Trust & Privileged Access",
        description:
          "Implementing ZTNA, ARCON PAM, enterprise firewalls, and secure API ecosystems (IBM API Connect) for fintech and regulated environments.",
        tags: ["ZTNA", "ARCON PAM", "Fortigate", "MikroTik", "Cisco", "IBM API Connect"],
      },
      {
        id: "svc-leadership",
        title: "TECHNOLOGY LEADERSHIP & GOVERNANCE",
        subtitle: "From Strategy to Delivery",
        description:
          "Acting as technical authority across solution planning, vendor alignment, governance, and cross-functional engineering coordination.",
        tags: ["Solution planning", "Vendor alignment", "Governance", "Team leadership"],
      },
    ],
  },
  career: {
    headingLine1: "My career &",
    headingLine2: "experience",
    entries: [
      {
        id: "career-pgi",
        role: "Technical Lead – Infrastructure & Solutions Architecture",
        org: "PT. Platinumetrix Global Inovasi",
        period: "Jul 2022 – Now",
        description:
          "Led end-to-end infrastructure and solution architecture for enterprise clients including MNC Bank, Smartfren, and Gomamam. Architected a secure API ecosystem with IBM API Connect, implemented ZTNA and ARCON PAM, and defined network segmentation and HA topology for fintech and telecom. Technical authority across solution planning, vendor alignment, and the full delivery lifecycle.",
      },
      {
        id: "career-diagnos",
        role: "Supervisor IT Infrastructure & Support",
        org: "PT. Diagnos Laboratorium Utama Tbk",
        period: "2021–2022",
        description:
          "Supervised infrastructure and support teams across all branches. Deployed MikroTik core routers with L2TP + IPSec VPN, managed Dell hyperconverged infrastructure, and led IT budgeting, asset management, and system upgrades while reducing downtime.",
      },
      {
        id: "career-mizuho",
        role: "IT Infrastructure Specialist",
        org: "PT. Mizuho Balimor Finance",
        period: "2020–2021",
        description:
          "Ran infrastructure operations, network monitoring, and IT planning in a fintech environment. Implemented Fortigate firewalls, MikroTik core routers, and Cisco core switches, and administered on-prem servers to international financial data-security standards.",
      },
      {
        id: "career-rps",
        role: "IT Professional Service Engineer",
        org: "PT. Retail Performance Solution",
        period: "2019–2020",
        description:
          "System integrator delivering RetailNext analytics, Jira, and enterprise IT services. Ran UAT and PoC for client implementations and provided end-user support and system monitoring.",
      },
      {
        id: "career-infracom",
        role: "Data Center Operation",
        org: "PT. Infracom Telesarana",
        period: "2017–2019",
        description:
          "Operated data center facilities supporting VSAT satellite communications (Thaicom, MetraSat, Gilat). Managed Cisco Catalyst core routers and ASA firewalls, reducing downtime via proactive fault detection.",
      },
      {
        id: "career-telkom",
        role: "Network Engineer (Freelance)",
        org: "PT. Telkom Akses",
        period: "2015",
        description:
          "Supported the national copper-to-fiber migration: installed and configured ODP and ONT, and performed fiber optic splicing for stable customer connectivity.",
      },
    ],
  },
  work: {
    heading: "My Work",
    projects: [
      {
        id: "proj-callhq",
        title: "CallHQ",
        category: "Voice AI Calling Platform",
        tools: "Voice AI, Calling Automation, CRM Integrations",
        image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767083/portfolio/projects/wt1z3wvll1npt4459oo4.png",
        link: "https://callhq.ai",
      },
      {
        id: "proj-wa",
        title: "Whatsapp Automation",
        category: "WABA Application",
        tools: "WhatsApp Business API, Workflow Automation, Notifications",
        image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767086/portfolio/projects/c4gl2pkebgwp0s7xqcot.png",
        link: "https://whatsapp.callhq.ai",
      },
      {
        id: "proj-broki",
        title: "Broki",
        category: "Real Estate Platform for FnB Industry",
        tools: "Property Discovery, Lead Management, Marketplace Workflows",
        image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767089/portfolio/projects/fuokkfmzbmgchplmyn14.png",
        link: "https://broki.in",
      },
      {
        id: "proj-orrdr",
        title: "Orrdr.com",
        category: "Ecommerce Platform and Mobile App",
        tools: "Ecommerce, Mobile Experience, Order Management",
        image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767092/portfolio/projects/ir6anx2pymtjmr9rax8p.png",
        link: "https://orrdr.com",
      },
    ],
  },
  contact: {
    title: "Contact",
    connectLabel: "Connect",
    connectLinkText: "LinkedIn — andhikanurdyansyah",
    connectLinkUrl: "https://www.linkedin.com/in/andhikanurdyansyah/",
    educationLabel: "Education",
    education: [
      {
        id: "edu-ut-mini",
        text: "Bachelor of Computer Science, Universitas Terbuka — 2021–Present",
      },
      {
        id: "edu-tamhar-mini",
        text: "Computer & Network Engineering, Islamic School Vocational High School of Taman Harapan — Graduated",
      },
    ],
    socialLabel: "Social",
    socials: [
      { id: "soc-gh", label: "GitHub", url: "https://github.com/andhikanurdyansyah" },
      {
        id: "soc-li",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/andhikanurdyansyah/",
      },
    ],
    footerCredit: "Andhika Nurdyansyah",
    footerYear: "2026",
  },
  education: {
    eyebrow: "WHERE I STUDIED",
    heading: "Education.",
    intro: "Formal education and academic journey, highlighting coursework, technical focus areas, and continuous learning.",
    items: [
      {
        id: "edu-bachelor-of-computer-science",
        title: "Bachelor of Computer Science",
        institution: "Universitas Terbuka",
        location: "Indonesia",
        period: "2021 – Present",
        description: "Focus on Data Analysis and Information Systems.",
        bullets: ["Focus on Data Analysis and Information Systems.", "Coursework includes Data Visualization, Systems Analysis, and Cloud Computing."],
        tags: ["data", "cloud"],
        image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767023/portfolio/education/aow8tb5ztfxlv25n09dr.png",
        linkLabel: "Visit UT",
        linkUrl: "https://www.ut.ac.id/",
      },
      {
        id: "edu-computer-network-engineering",
        title: "Computer & Network Engineering",
        institution: "Islamic School Vocational High School of Taman Harapan",
        location: "",
        period: "Graduated",
        description: "",
        bullets: [],
        tags: ["networking"],
        image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767025/portfolio/education/q9thqln97g3kfukfgwyp.png",
        linkLabel: "Visit Tamhar",
        linkUrl: "https://online.tamhar.sch.id/",
      },
      {
        id: "edu-online-courses",
        title: "Online Courses",
        institution: "Udemy",
        location: "",
        period: "Ongoing",
        description: "",
        bullets: [],
        tags: ["self-learning"],
        image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767026/portfolio/education/gwknclncu3linflrhhhw.png",
        linkLabel: "View Profile",
        linkUrl: "https://www.udemy.com/user/andhika-nurdyansyah/",
      },
    ],
  },
  certifications: {
    eyebrow: "PROFESSIONAL PROOF",
    heading: "Certifications.",
    intro: "Professional certifications and credentials that validate expertise across cloud, security, networking, data, integration, and DevOps.",
    items: [
      { id: "cert-api-connect-sales-foundation", title: "API Connect Sales Foundation", issuer: "IBM", issuedAt: "2025-06", category: "Integration", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767028/portfolio/certifications/mgjiodrnuno56qrgcwdc.png", credentialUrl: "https://drive.google.com/file/d/1jomvySqIu7cMMg0fW5TcqDmmYPo8Q0Zn/view?usp=sharing" },
      { id: "cert-ibm-api-connect-technical-sales-intermediate", title: "IBM API Connect Technical Sales Intermediate", issuer: "IBM", issuedAt: "2025-06", category: "Integration", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767029/portfolio/certifications/bj7nceuma28dn95evwtm.png", credentialUrl: "https://drive.google.com/file/d/19T-FZ7KwAyqTjPNj_AAw2kCoWKcAoBbL/view?usp=sharing" },
      { id: "cert-cloud-pak-for-integration-sales-foundation-v2", title: "Cloud Pak for Integration Sales Foundation V2", issuer: "IBM", issuedAt: "2025-06", category: "Cloud", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767031/portfolio/certifications/aqyereeyxmxjvvmcx20u.png", credentialUrl: "https://drive.google.com/file/d/1H2p4vzP4vIPuRkrYabHnQT2dnMyaX4DE/view?usp=sharing" },
      { id: "cert-cloud-pak-for-integration-technical-sales-intermed", title: "Cloud Pak for Integration Technical Sales Intermediate", issuer: "IBM", issuedAt: "2025-06", category: "Cloud", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767033/portfolio/certifications/pegsucdsb1ub0va8tk4p.png", credentialUrl: "https://drive.google.com/file/d/1-bIsurUB44A11aaNgF_XpMLTRUF0_z4V/view?usp=sharing" },
      { id: "cert-guardium-data-encryption-sales-foundation", title: "Guardium Data Encryption Sales Foundation", issuer: "IBM", issuedAt: "2025-06", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767035/portfolio/certifications/ighewqv7t874cuwjula6.png", credentialUrl: "https://drive.google.com/file/d/16tOjIbLeVa8aSpJ_wjF1q8T1tXIJUFZb/view?usp=sharing" },
      { id: "cert-guardium-data-encryption-technical-sales-intermedi", title: "Guardium Data Encryption Technical Sales Intermediate", issuer: "IBM", issuedAt: "2025-06", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767036/portfolio/certifications/shntoyyxf2vguf8rrw8b.png", credentialUrl: "https://drive.google.com/file/d/1r3u5FQ7OxtUpIm7flKmEoo2M3xVmI3Wj/view?usp=sharing" },
      { id: "cert-sevone-sales-foundation", title: "SevOne Sales Foundation", issuer: "IBM", issuedAt: "2025-05", category: "Professional", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767038/portfolio/certifications/tfnk8jdqqnfhhgkxugjq.png", credentialUrl: "https://drive.google.com/file/d/1sAUsIrFu0ICGCwWWUPx1DXUYz4KpbhPr/view?usp=sharing" },
      { id: "cert-sevone-intermediate", title: "SevOne Intermediate", issuer: "IBM", issuedAt: "2025-05", category: "Professional", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767040/portfolio/certifications/onwna9coogw6khju02no.png", credentialUrl: "https://drive.google.com/file/d/1cacZe81I45BIBXVDXJ53H0CKOVP6D9vT/view?usp=sharing" },
      { id: "cert-cloud-tech-fundamentals", title: "Cloud Tech Fundamentals", issuer: "ACRONIS", issuedAt: "2024-12", category: "Cloud", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767042/portfolio/certifications/gynoknjx2vwoblw9p1ml.png", credentialUrl: "https://www.credly.com/badges/c4e07de0-1256-4b1f-bc6f-a627feb5e7d8/public_url" },
      { id: "cert-data-analytics-essentials", title: "Data Analytics Essentials", issuer: "Cisco Networking Academy", issuedAt: "2024-03", category: "Data", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767044/portfolio/certifications/rzsflgdrizcy1bqwheur.png", credentialUrl: "https://drive.google.com/file/d/1onB4D919MXw-6RFlrs1PaOgBf0sHxfL_/view?usp=sharing" },
      { id: "cert-cyber-threat-management", title: "Cyber Threat Management", issuer: "Cisco Networking Academy", issuedAt: "2023-07", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767046/portfolio/certifications/dua4qr4enbgreaipebdd.png", credentialUrl: "https://drive.google.com/file/d/1LYQZKaHB3pHbTUAQoqR-AlnUrwLL5Sva/view?usp=sharing" },
      { id: "cert-introduction-to-cybersecurity", title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", issuedAt: "2023-07", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767048/portfolio/certifications/swaeza9i1gmv1o0z7rsy.png", credentialUrl: "https://drive.google.com/file/d/1KhQwzHBC2CCCW32XfKJevSlpsMkmTEM8/view?usp=sharing" },
      { id: "cert-ccna-introduction-to-networks", title: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", issuedAt: "2020-07", category: "Networking", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767049/portfolio/certifications/nzwci0zblyra2k1vbn3c.png", credentialUrl: "https://www.credly.com/badges/61a31160-6ce8-4276-9ef3-218670691da5/public_url" },
      { id: "cert-fortanix-certified-administrator", title: "Fortanix Certified Administrator", issuer: "Fortanix University", issuedAt: "2023-08", category: "Professional", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767051/portfolio/certifications/xyhtig6lyqcigatbt6at.png", credentialUrl: "https://drive.google.com/file/d/1LAywOwIc0MCu2PapD5xHBxC92AO6ALp5/view?usp=sharing" },
      { id: "cert-intro-to-data-analytics", title: "Intro to Data Analytics", issuer: "RevoU", issuedAt: "2022-08", category: "Data", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767053/portfolio/certifications/e4lzrd0fhipqb1gxyog0.png", credentialUrl: "https://drive.google.com/file/d/1LitlG8ly2BWsgH6mMjUoHbzsEyWBsFp_/view?usp=sharing" },
      { id: "cert-pmp-project-management-fundamental-concepts-for-be", title: "PMP Project Management - Fundamental Concepts for Beginners", issuer: "Alison.com", issuedAt: "2023-07", category: "Project Management", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767054/portfolio/certifications/f61cfgqlyvs5gv1zbad9.png", credentialUrl: "https://alison.com/certification/check/%242y%2410%24FTtCnOYDxzQyNKgEUkRrkepzzxJWPz1DftmpOZUKX1MzfJzYsnQe2" },
      { id: "cert-diploma-in-project-management", title: "Diploma in Project Management", issuer: "Alison.com", issuedAt: "2023-07", category: "Project Management", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767054/portfolio/certifications/f61cfgqlyvs5gv1zbad9.png", credentialUrl: "https://alison.com/certification/check/%242y%2410%24C3e2Qc3J39SLNnu813HOOesHPajvUGlvjwzLt7R8mX4f4QLnTP6.W" },
      { id: "cert-ccna-cybersecurity-operations", title: "CCNA CyberSecurity Operations", issuer: "Digitalent Kominfo", issuedAt: "2020-07", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767056/portfolio/certifications/n8onciddbvtropt5b6ah.png", credentialUrl: "https://drive.google.com/file/d/1u6w3aQ5-xTocnkOgdlo7SzN9vkyP-Y71/view?usp=sharing" },
      { id: "cert-devops-series-server-automation", title: "DevOps Series : Server Automation", issuer: "Udemy", issuedAt: "2020-07", category: "DevOps", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767058/portfolio/certifications/numbglymaswdsjnymll3.png", credentialUrl: "https://drive.google.com/file/d/1tzyAGIbACiBCZIY-qmlu6DEgGnAks-MG/view?usp=sharing" },
      { id: "cert-ethical-hacking-course", title: "Ethical Hacking Course", issuer: "Udemy", issuedAt: "2020-07", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767058/portfolio/certifications/numbglymaswdsjnymll3.png", credentialUrl: "https://drive.google.com/file/d/1tXrB8sUE68WhaMV3jDjY2SBcuNOM1iNe/view?usp=sharing" },
      { id: "cert-advanced-cybersecurity-malware", title: "Advanced Cybersecurity Malware", issuer: "Udemy", issuedAt: "2020-07", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767058/portfolio/certifications/numbglymaswdsjnymll3.png", credentialUrl: "https://drive.google.com/file/d/1LweYv8pc4b4KDnT170tLjS1kdWlT9gGi/view?usp=sharing" },
      { id: "cert-cyber-security-foundation", title: "Cyber Security Foundation", issuer: "Certi Prof", issuedAt: "2020-11", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767060/portfolio/certifications/muf2r2vbsnmr1c9y0k1o.png", credentialUrl: "https://drive.google.com/file/d/1tBKDqKG6YRXOSBIX6Dz-dhX10VZ3k-cR/view?usp=sharing" },
      { id: "cert-certified-network-security-specialist", title: "Certified Network Security Specialist", issuer: "International Cybersecurity Institute", issuedAt: "2020-06", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767062/portfolio/certifications/ehnvn8ukx2fldqhohdoy.png", credentialUrl: "https://drive.google.com/file/d/1tw0xq-oSTNY777_C8acNW4jEUHpSunyi/view?usp=sharing" },
      { id: "cert-nse-2-network-security-associate", title: "NSE 2 Network Security Associate", issuer: "Fortinet Institute", issuedAt: "2020-10", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767063/portfolio/certifications/h0e7pav49daprosvivcz.png", credentialUrl: "https://drive.google.com/file/d/1tj2smrHbqEWucR7XN4q55dtShLeR6xN9/view?usp=sharing" },
      { id: "cert-solutions-architect-associate", title: "Solutions Architect - Associate", issuer: "AWS Cloud", issuedAt: "2019-02", category: "Cloud", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767064/portfolio/certifications/btgcqn5tavw5zx3kmoqc.png", credentialUrl: "https://drive.google.com/file/d/1tJ-_SIG7I2hbphlQ-m2oJ_nN2p65EEkq/view?usp=sharing" },
      { id: "cert-oracle-certified-foundation-associate", title: "Oracle Certified Foundation Associate", issuer: "Oracle Cloud", issuedAt: "2022-06", category: "Cloud", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767066/portfolio/certifications/ttrpgclomfnghrydlvke.png", credentialUrl: "https://drive.google.com/file/d/16rNu9kLZxpMQvmLLkGpxRoCL-Ns1xlrp/view?usp=sharing" },
      { id: "cert-cloud-computing-specialist", title: "Cloud Computing Specialist", issuer: "Alibaba Cloud", issuedAt: "2019-11", category: "Cloud", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767068/portfolio/certifications/hqshfy2ikcehsv7yd5tu.png", credentialUrl: "https://drive.google.com/file/d/1tNyiPM1Fjc0zV60o3S9tfAoImEIMPBS9/view?usp=sharing" },
      { id: "cert-et80-xg-firewall-v17-0", title: "ET80-XG Firewall V17.0", issuer: "Sophos Certified Engineer", issuedAt: "2019-04", category: "Security", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767069/portfolio/certifications/egx1ywmlzcmcm9498m8g.png", credentialUrl: "https://drive.google.com/file/d/1t_Z_Qm7ODhe9lB7oUyaQW-hTwlBxqgQP/view?usp=sharing" },
      { id: "cert-zyxel-certified-network-professional", title: "Zyxel Certified Network Professional", issuer: "Zyxel Certified", issuedAt: "2019-10", category: "Networking", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767071/portfolio/certifications/weoxrz7fyuphaj0vds8s.png", credentialUrl: "https://drive.google.com/file/d/1tQslzkPVk8e05U_uZmT31cskQEw9O_y9/view?usp=sharing" },
      { id: "cert-nutanix-end-user-computing-administration-online", title: "Nutanix End User Computing Administration Online", issuer: "Nutanix University", issuedAt: "2022-06", category: "Cloud", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767072/portfolio/certifications/rhymf1mvvwlpmi30cu7k.png", credentialUrl: "https://drive.google.com/file/d/16QjxvVrJH-iO9-HvrVP0vHNVd1dvUtC8/view?usp=sharing" },
      { id: "cert-networking-fundamental", title: "Networking Fundamental", issuer: "Microsoft Academy", issuedAt: "2018-12", category: "Networking", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767074/portfolio/certifications/ifekznehfq5rfgqgfcpl.png", credentialUrl: "https://drive.google.com/file/d/1t2NmdksMm_nhHsOiaYfuC_X9yaYWWJXS/view?usp=sharing" },
      { id: "cert-multi-cloud-network-associate", title: "Multi Cloud Network Associate", issuer: "Aviatrix Certified Engineer", issuedAt: "2020-07", category: "Cloud", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767075/portfolio/certifications/ccf5wj3eu1oyah6ui5aw.png", credentialUrl: "https://drive.google.com/file/d/1uLecpihuPO0LSlN1DUIVDLCC_8hlTyjh/view?usp=sharing" },
      { id: "cert-network-device-certified", title: "Network Device Certified", issuer: "Cybrary", issuedAt: "2018-12", category: "Networking", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767077/portfolio/certifications/b9kckfrbrhmhkez0ons4.png", credentialUrl: "https://drive.google.com/file/d/1u4fdPpO_CS-rqxyeLMnAuN0kKUraqKSw/view?usp=sharing" },
      { id: "cert-html-fundamental", title: "HTML Fundamental", issuer: "sololearn", issuedAt: "2018-12", category: "Professional", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767079/portfolio/certifications/od8n6on3lwsuil1h73hm.png", credentialUrl: "https://drive.google.com/file/d/1tdSWallRatCu9vi9K7GXLoXNAd4HM7gK/view?usp=sharing" },
      { id: "cert-secure-computer-user", title: "Secure Computer User", issuer: "Netkrom", issuedAt: "2018-12", category: "Professional", image: "https://res.cloudinary.com/dgdonqxya/image/upload/v1780767080/portfolio/certifications/n4pzid6u12rr92erbu75.png", credentialUrl: "https://drive.google.com/file/d/1uKnTqbvJvbVRe6pIrHnvmYcq_ASnguE-/view?usp=sharing" },
    ],
  },
  contactSection: {
    eyebrow: "LET'S BUILD",
    heading: "Contact.",
    copy: "Need infrastructure, cloud, automation, or AI-assisted delivery support? Send the context and I will help turn it into a practical execution plan.",
    email: "hello@andhikanurdyansyah.com",
    phone: "",
    location: "Indonesia",
    calendlyUrl: "",
    primaryCtaLabel: "Start a conversation",
    primaryCtaUrl: "mailto:hello@andhikanurdyansyah.com",
  },
  uploadConfig: {
    cloudName: "dgdonqxya",
    uploadPreset: "portfolio_unsigned",
    folder: "portfolio",
  },
  socialIcons: [
    { id: "si-gh", label: "GitHub", url: "https://github.com/akashrmalhotra" },
    {
      id: "si-li",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/akashrmalhotra/",
    },
    {
      id: "si-yt",
      label: "YouTube",
      url: "https://www.youtube.com/@Leftbraincoder",
    },
    {
      id: "si-ig",
      label: "Instagram",
      url: "https://www.instagram.com/leftbraincoder/",
    },
  ],
};
