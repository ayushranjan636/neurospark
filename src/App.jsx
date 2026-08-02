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
              <a href={`tel:${site.contact.phone.replace(/\s+/g, '')}`}>{site.contact.phone}</a>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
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
              <a href="https://wa.me/919931552944" target="_blank" rel="noreferrer">
                » WhatsApp Enquiry
              </a>
              <a href="tel:+919931552944">» Call Now</a>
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
