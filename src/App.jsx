import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import SiteLayout from './components/SiteLayout';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CoursePage from './pages/CoursePage';
import CoursesPage from './pages/CoursesPage';
import HomePage from './pages/HomePage';
import NewsletterForm from './components/NewsletterForm';
import PopupForm from './components/PopupForm';
import SocialSidebar from './components/SocialSidebar';
import { site } from './content';

function App() {
  const location = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.8,
      infinite: false,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname]);

  const scrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <SiteLayout>
      <PopupForm />
      <SocialSidebar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:slug" element={<CoursePage />} />
        <Route path="/programs" element={<Navigate to="/courses" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="site-footer big-footer light-footer">
        <div className="footer-giant section-shell">
          <p className="footer-kicker">Spark Your Brain. Shape Your Future.</p>
          <h2 className="footer-wordmark">
            Neuro<span className="text-orange">Spark</span>
          </h2>
          <p className="footer-sub">Enquiries only · 100% refund if you see no effect</p>
        </div>

        <div className="section-shell footer-top">
          <div className="footer-brand-block">
            <h3>{site.common.footerCta}</h3>
            <div className="footer-brand-row">
              <img src="/NSH_logo.png" alt="NeuroSpark logo" className="footer-logo" />
              <div>
                <strong>NeuroSpark Hub</strong>
                <p>{site.common.brandTag}</p>
              </div>
            </div>
            <div className="footer-contact-lines">
              <a href="tel:+919523379924">+91 95233 79924</a>
              <a href="mailto:hello@neurospark.in">hello@neurospark.in</a>
            </div>
            
            <NewsletterForm />

            <div className="footer-social-links" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <a href="https://www.instagram.com/neurospark_hub/" target="_blank" rel="noreferrer" aria-label="Instagram" style={{ color: 'inherit' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm3.98-10.181a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/neurospark-hub/" target="_blank" rel="noreferrer" aria-label="LinkedIn" style={{ color: 'inherit' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.924 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61592939396239" target="_blank" rel="noreferrer" aria-label="Facebook" style={{ color: 'inherit' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="mailto:hello@neurospark.in" aria-label="Email" style={{ color: 'inherit' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-links">
            <div>
              <h3>{site.common.explore}</h3>
              <Link to="/">» Home</Link>
              <Link to="/courses">» Courses</Link>
              <Link to="/about">» About</Link>
            </div>
            <div>
              <h3>{site.common.company}</h3>
              <Link to="/about">» Team</Link>
              <Link to="/contact">» Contact</Link>
            </div>
            <div>
              <h3>{site.common.support}</h3>
              <a href="mailto:hello@neurospark.in" target="_blank" rel="noreferrer">
                » Email Enquiry
              </a>
              <a href="tel:+919523379924">» Call Now</a>
            </div>
          </div>
        </div>

        <div className="section-shell footer-bottom">
          <p>© 2026 NeuroSpark. {site.common.rights}</p>
          <button className="scroll-top" type="button" onClick={scrollTop} aria-label={site.common.scrollTop}>
            ↑
          </button>
        </div>
      </footer>
    </SiteLayout>
  );
}

export default App;
