import { useEffect, useRef } from "react";
import { MdArrowOutward, MdCopyright, MdMailOutline, MdPhone, MdLocationOn, MdCalendarToday } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolioContent } from "../context/PortfolioContentProvider";
import "./styles/Contact.css";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const {
    content: { contactSection, contact, socialIcons },
  } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const ctx = gsap.context(() => {
      if (isMobile) {
        const items = gsap.utils.toArray<HTMLElement>(".contact-reveal");
        items.forEach((item, index) => {
          gsap.fromTo(item, { autoAlpha: 0, y: 28 }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            delay: Math.min(index * 0.06, 0.18),
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: { trigger: item, start: "top 94%", once: true },
          });
        });
        ScrollTrigger.refresh();
        return;
      }

      gsap.fromTo(
        ".contact-reveal",
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="contact-section section-container" id="contact" ref={sectionRef}>
      <div className="contact-grid">
        <div className="contact-headline contact-reveal">
          <p className="portfolio-eyebrow">{contactSection.eyebrow}</p>
          <h2>{contactSection.heading}</h2>
          <p className="contact-copy">{contactSection.copy}</p>
          {contactSection.primaryCtaUrl && (
            <a
              className="contact-cta"
              href={contactSection.primaryCtaUrl}
              target={contactSection.primaryCtaUrl.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              data-cursor="disable"
            >
              {contactSection.primaryCtaLabel || "Get in touch"} <MdArrowOutward />
            </a>
          )}
        </div>

        <ul className="contact-details contact-reveal" aria-label="Contact details">
          {contactSection.email && (
            <li>
              <span className="contact-detail-icon" aria-hidden="true"><MdMailOutline /></span>
              <div>
                <span className="contact-detail-label">Email</span>
                <a href={`mailto:${contactSection.email}`} data-cursor="disable">{contactSection.email}</a>
              </div>
            </li>
          )}
          {contactSection.phone && (
            <li>
              <span className="contact-detail-icon" aria-hidden="true"><MdPhone /></span>
              <div>
                <span className="contact-detail-label">Phone</span>
                <a href={`tel:${contactSection.phone.replace(/\s+/g, "")}`} data-cursor="disable">{contactSection.phone}</a>
              </div>
            </li>
          )}
          {contactSection.location && (
            <li>
              <span className="contact-detail-icon" aria-hidden="true"><MdLocationOn /></span>
              <div>
                <span className="contact-detail-label">Location</span>
                <span>{contactSection.location}</span>
              </div>
            </li>
          )}
          {contactSection.calendlyUrl && (
            <li>
              <span className="contact-detail-icon" aria-hidden="true"><MdCalendarToday /></span>
              <div>
                <span className="contact-detail-label">Schedule</span>
                <a
                  href={contactSection.calendlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                >
                  Book a call
                </a>
              </div>
            </li>
          )}
        </ul>

        {socialIcons && socialIcons.length > 0 && (
          <div className="contact-socials contact-reveal">
            <span className="contact-detail-label">Follow</span>
            <div className="contact-socials-row">
              {socialIcons.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                  className="contact-social-link"
                >
                  {social.label} <MdArrowOutward />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <footer className="contact-footer contact-reveal">
        <span className="contact-footer-credit">
          Designed and developed by <span>{contact.footerCredit}</span>
        </span>
        <span className="contact-footer-year">
          <MdCopyright aria-hidden="true" /> {contact.footerYear}
        </span>
      </footer>
    </section>
  );
};

export default Contact;
