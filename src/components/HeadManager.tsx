import { useEffect } from "react";
import { usePortfolioContent } from "../context/PortfolioContentProvider";

const TAG_ATTR = "data-portfolio-meta";

function setMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(`[${TAG_ATTR}="${selector}"]`);
  if (!el) {
    const tagName = selector.startsWith("link:") ? "link" : "meta";
    el = document.createElement(tagName) as HTMLMetaElement | HTMLLinkElement;
    el.setAttribute(TAG_ATTR, selector);
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    if (v) el.setAttribute(k, v);
    else el.removeAttribute(k);
  }
}

function setLink(rel: string, href: string, extra: Record<string, string> = {}) {
  if (!href) {
    const existing = document.head.querySelector(`[${TAG_ATTR}="link:${rel}"]`);
    existing?.remove();
    return;
  }
  setMeta(`link:${rel}`, { rel, href, ...extra });
}

export default function HeadManager() {
  const { content } = usePortfolioContent();
  const { site, branding, analytics, identity } = content;

  useEffect(() => {
    document.documentElement.lang = site.language || "en";
    document.title = site.title || `${identity.firstName} ${identity.lastName}`;

    setMeta("meta:description", { name: "description", content: site.description });
    setMeta("meta:keywords", { name: "keywords", content: site.keywords });
    setMeta("meta:author", { name: "author", content: site.author });
    setMeta("meta:theme-color", { name: "theme-color", content: branding.themeColor });
    setMeta("meta:viewport", { name: "viewport", content: "width=device-width, initial-scale=1.0" });

    // Open Graph
    setMeta("meta:og:title", { property: "og:title", content: site.title });
    setMeta("meta:og:description", { property: "og:description", content: site.description });
    setMeta("meta:og:type", { property: "og:type", content: "website" });
    setMeta("meta:og:url", { property: "og:url", content: site.canonicalUrl });
    setMeta("meta:og:image", { property: "og:image", content: branding.ogImageUrl });
    setMeta("meta:og:site_name", { property: "og:site_name", content: site.author });

    // Twitter
    setMeta("meta:tw:card", { name: "twitter:card", content: branding.ogImageUrl ? "summary_large_image" : "summary" });
    setMeta("meta:tw:title", { name: "twitter:title", content: site.title });
    setMeta("meta:tw:description", { name: "twitter:description", content: site.description });
    setMeta("meta:tw:image", { name: "twitter:image", content: branding.ogImageUrl });

    // Favicons
    setLink("icon", branding.faviconUrl, { type: branding.faviconUrl.endsWith(".svg") ? "image/svg+xml" : "image/png" });
    setLink("apple-touch-icon", branding.appleTouchIconUrl || branding.faviconUrl);
    setLink("canonical", site.canonicalUrl);

    // Accent color CSS variable
    if (branding.accentColor) {
      document.documentElement.style.setProperty("--brand-accent", branding.accentColor);
    }
  }, [site, branding, identity]);

  // Analytics — inject once per id
  useEffect(() => {
    const ga = analytics.googleAnalyticsId.trim();
    const plausible = analytics.plausibleDomain.trim();

    document.head.querySelectorAll("[data-portfolio-analytics]").forEach((n) => n.remove());

    if (ga) {
      const s1 = document.createElement("script");
      s1.async = true;
      s1.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
      s1.setAttribute("data-portfolio-analytics", "ga-loader");
      document.head.appendChild(s1);
      const s2 = document.createElement("script");
      s2.setAttribute("data-portfolio-analytics", "ga-config");
      s2.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`;
      document.head.appendChild(s2);
    }
    if (plausible) {
      const s = document.createElement("script");
      s.defer = true;
      s.src = "https://plausible.io/js/script.js";
      s.setAttribute("data-domain", plausible);
      s.setAttribute("data-portfolio-analytics", "plausible");
      document.head.appendChild(s);
    }
  }, [analytics]);

  return null;
}
