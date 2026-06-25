import { useEffect, useRef, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolioContent } from "../context/PortfolioContentProvider";
import "./styles/Education.css";

gsap.registerPlugin(ScrollTrigger);

const EducationImage = ({ src, alt }: { src: string; alt: string }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <div className="education-image-fallback" aria-hidden="true">{alt.slice(0, 2).toUpperCase()}</div>;
  }

  return (
    <img
      src={src}
      alt={alt}
      width="320"
      height="220"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
};

const Education = () => {
  const {
    content: { education },
  } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const ctx = gsap.context(() => {
      if (isMobile) {
        const items = gsap.utils.toArray<HTMLElement>(".education-reveal");
        items.forEach((item, index) => {
          gsap.fromTo(
            item,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              delay: Math.min(index * 0.04, 0.16),
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: {
                trigger: item,
                start: "top 94%",
                once: true,
              },
            }
          );
        });
        ScrollTrigger.refresh();
        return;
      }

      gsap.fromTo(
        ".education-reveal",
        { autoAlpha: 0, y: 44 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [education.items.length]);

  return (
    <section className="education-section section-container" id="education" ref={sectionRef}>
      <div className="portfolio-section-heading education-reveal">
        <p className="portfolio-eyebrow">{education.eyebrow}</p>
        <h2>{education.heading}</h2>
        <p>{education.intro}</p>
      </div>

      <div className="education-timeline" aria-label="Education timeline">
        {education.items.map((item) => (
          <article className="education-card education-reveal" key={item.id}>
            <div className="education-media">
              <EducationImage src={item.image} alt={`${item.institution} logo`} />
            </div>
            <div className="education-content">
              <div className="education-meta">
                <span>{item.period}</span>
                <span>{item.location}</span>
              </div>
              <h3>{item.title}</h3>
              <h4>{item.institution}</h4>
              <p>{item.description}</p>
              {item.bullets.length > 0 && (
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              <div className="education-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {item.linkUrl && item.linkUrl !== "#" && (
                <a href={item.linkUrl} target="_blank" rel="noreferrer" className="education-link" data-cursor="disable">
                  {item.linkLabel || "Learn more"} <MdArrowOutward />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Education;
