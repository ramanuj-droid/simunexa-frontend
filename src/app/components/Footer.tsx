
import Link from "next/link";
import "./Footer.scss";

const footerLinks = [
  {
    title: "Platform",
    links: [
      { label: "Explore", href: "/explore" },
      { label: "Subjects", href: "/subjects" },
      { label: "Experiments", href: "/experiments" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="17.5" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.6 10h3.2v10H3.6V10Zm5.2 0h3.1v1.4h.1c.5-.9 1.5-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5V20h-3.2v-4.7c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V20H8.8V10Z"
        />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.6 15.5v-7l6 3.5-6 3.5Z"
        />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8h3.4Z"
        />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="website-footer">
      <div className="website-footer__container">
        <div className="website-footer__top">
          {/* BRAND */}
          <div className="website-footer__brand">
            <Link href="/" className="website-footer__logo">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <ellipse
                  cx="24"
                  cy="24"
                  rx="8"
                  ry="21"
                  stroke="currentColor"
                  strokeWidth="2.4"
                />
                <ellipse
                  cx="24"
                  cy="24"
                  rx="8"
                  ry="21"
                  transform="rotate(60 24 24)"
                  stroke="currentColor"
                  strokeWidth="2.4"
                />
                <ellipse
                  cx="24"
                  cy="24"
                  rx="8"
                  ry="21"
                  transform="rotate(120 24 24)"
                  stroke="currentColor"
                  strokeWidth="2.4"
                />
                <circle cx="24" cy="24" r="3" fill="currentColor" />
              </svg>

              <span>SimuNexa</span>
            </Link>

            <p>
              Learn engineering through interactive simulations,
              practical experiments, and visual learning experiences.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="website-footer__socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* FOOTER LINKS */}
          <div className="website-footer__links">
            {footerLinks.map((group) => (
              <div
                className="website-footer__link-group"
                key={group.title}
              >
                <h3>{group.title}</h3>

                {group.links.map((link) => (
                  <Link href={link.href} key={link.label}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="website-footer__bottom">
          <p>© 2026 SimuNexa. All rights reserved.</p>

          <div className="website-footer__bottom-links">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
