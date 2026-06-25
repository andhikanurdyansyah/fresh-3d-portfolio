import { useEffect, useRef, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolioContent } from "../context/PortfolioContentProvider";
import "./styles/Certifications.css";

gsap.registerPlugin(ScrollTrigger);

const formatIssued = (value: string) => {
  if (!value) return "";
  const [year, month] = value.split("-");
  if (!month) return year;
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const idx = parseInt(month, 10) - 1;
  return months[idx] ? `${months[idx]} ${year}` : year;
};

const CertBadge = ({ src, issuer }: { src: string; issuer: string }) => {
  const [failed, setFailed] = useState(false);
  const initials = issuer
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  if (!src || failed) {
    return (
      <div className="cert-badge cert-badge-fallback" aria-hidden="true">
        {initials}
      </div>
    );
  }

  return (
    <div className="cert-badge">
      <img
        src={src}
        alt={`${issuer} credential badge`}
        width="64"
        height="64"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  );
};

const Certifications = () => {
  const {
    content: { certifications },
  } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const ctx = gsap.context(() => {
      if (isMobile) {
        const items = gsap.utils.toArray<HTMLElement>(".cert-reveal");
        items.forEach((item, index) => {
          gsap.fromTo(item, { autoAlpha: 0, y: 24 }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            delay: Math.min(index * 0.025, 0.12),
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: { trigger: item, start: "top 96%", once: true },
          });
        });
        ScrollTrigger.refresh();
        return;
      }

      gsap.fromTo(
        ".cert-reveal",
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [certifications.items.length]);

  return (
    <section className="certifications-section section-container" id="certifications" ref={sectionRef}>
      <div className="portfolio-section-heading cert-reveal">
        <p className="portfolio-eyebrow">{certifications.eyebrow}</p>
        <h2>{certifications.heading}</h2>
        <p>{certifications.intro}</p>
      </div>

      <div className="certifications-grid">
        {certifications.items.map((item) => {
          const hasLink = item.credentialUrl && item.credentialUrl !== "#";
          const CardTag = hasLink ? "a" : "div";
          return (
            <CardTag
              key={item.id}
              className="cert-card cert-reveal"
              {...(hasLink
                ? {
                    href: item.credentialUrl,
                    target: "_blank",
                    rel: "noreferrer",
                    "data-cursor": "disable",
                  }
                : {})}
            >
              <div className="cert-card-top">
                <CertBadge src={item.image} issuer={item.issuer} />
                <span className="cert-category">{item.category}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="cert-issuer">{item.issuer}</p>
              <div className="cert-card-footer">
                <span className="cert-date">{formatIssued(item.issuedAt)}</span>
                {hasLink && (
                  <span className="cert-view" aria-hidden="true">
                    View <MdArrowOutward />
                  </span>
                )}
              </div>
            </CardTag>
          );
        })}
      </div>
    </section>
  );
};

export default Certifications;
