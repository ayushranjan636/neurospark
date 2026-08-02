import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site } from '../content';

function SiteLayout({ children }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  // Scroll Reveal Observer for elements with .reveal-on-scroll or auto-target sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const elements = document.querySelectorAll(
      '.reveal-on-scroll, .course-tile, .trust-badge-grid, .team-card, .offer-simple, .promise-band, .single-price-card, .faq-list details'
    );
    elements.forEach((el) => {
      el.classList.add('reveal-on-scroll');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <div className="page-grid-bg" aria-hidden="true" />
      
      <header className={`site-header floating light-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="NeuroSpark home">
            <img src="/NSH_logo.png" alt="" className="brand-logo" />
            <span className="brand-name">NeuroSpark</span>
          </Link>

          <nav className="nav desktop-nav" aria-label="Primary">
            <NavLink to="/" end>
              {site.nav.home}
            </NavLink>
            <NavLink to="/courses">{site.nav.courses}</NavLink>
            <NavLink to="/about">{site.nav.about}</NavLink>
            <NavLink to="/contact">{site.nav.contact}</NavLink>
          </nav>

          <div className="header-actions">
            <Link className="header-cta desktop-only" to="/contact">
              {site.common.bookConsultation}
              <span className="cta-arrow" aria-hidden="true">
                →
              </span>
            </Link>

            <button
              type="button"
              className={`mobile-hamburger ${mobileNavOpen ? 'is-active' : ''}`}
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileNavOpen}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Sidebar Drawer */}
      <div
        className={`mobile-sidebar-backdrop ${mobileNavOpen ? 'open' : ''}`}
        onClick={() => setMobileNavOpen(false)}
        aria-hidden="true"
      />
      <aside className={`mobile-sidebar ${mobileNavOpen ? 'open' : ''}`} aria-label="Mobile menu">
        <div className="sidebar-header">
          <Link className="brand" to="/" onClick={() => setMobileNavOpen(false)}>
            <img src="/NSH_logo.png" alt="NeuroSpark" className="brand-logo" />
            <span className="brand-name">NeuroSpark</span>
          </Link>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav className="mobile-nav-links">
          <NavLink to="/" end onClick={() => setMobileNavOpen(false)}>
            <span className="nav-num">01</span>
            <span>{site.nav.home}</span>
          </NavLink>
          <NavLink to="/courses" onClick={() => setMobileNavOpen(false)}>
            <span className="nav-num">02</span>
            <span>{site.nav.courses}</span>
          </NavLink>
          <NavLink to="/about" onClick={() => setMobileNavOpen(false)}>
            <span className="nav-num">03</span>
            <span>{site.nav.about}</span>
          </NavLink>
          <NavLink to="/contact" onClick={() => setMobileNavOpen(false)}>
            <span className="nav-num">04</span>
            <span>{site.nav.contact}</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <Link className="btn-primary full-width" to="/contact" onClick={() => setMobileNavOpen(false)}>
            {site.common.bookConsultation}
            <span className="cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <div className="sidebar-contacts">
            <a href={`tel:${site.contact.phone.replace(/\s+/g, '')}`}>📞 {site.contact.phone}</a>
            <a href="https://wa.me/919931552944" target="_blank" rel="noreferrer">
              💬 WhatsApp Enquiry
            </a>
          </div>
        </div>
      </aside>

      {children}
    </>
  );
}

export default SiteLayout;
