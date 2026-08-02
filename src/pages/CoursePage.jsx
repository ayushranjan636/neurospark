import { Link, Navigate, useParams } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm';
import Marquee from '../components/Marquee';
import PriceTag from '../components/PriceTag';
import { courses, site } from '../content';

function CoursePage() {
  const { slug } = useParams();
  const course = courses[slug];

  if (!course) {
    return <Navigate to="/courses" replace />;
  }

  const isMPower = course.slug === 'm-power';

  return (
    <main className="page-main course-page">
      <section className="page-hero-band light-page-hero">
        <div className="section-shell page-hero">
          <p className="section-kicker">
            <Link to="/courses" className="crumb">
              Courses
            </Link>{' '}
            / {course.name}
          </p>
          <h1>{course.name}</h1>
          <p>{course.tagline}</p>
          <PriceTag
            original={course.launchOffer.original}
            offer={course.launchOffer.offer}
            lifetime={course.lifetime.price}
          />
          <p className="hero-note dark-note">Enquiry only · No payments on this website</p>
        </div>
      </section>

      <Marquee
        items={[course.name, 'Launch Offer ₹1,199', 'Lifetime ₹299', '100% Refund Promise', 'NeuroSpark']}
        className="band-marquee light-band thin"
      />

      <section className="section-pad">
        <div className="section-shell course-layout">
          <div className="course-main">
            <div className="course-block">
              <h2>Overview</h2>
              {course.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {course.helpsWith ? (
              <div className="course-block">
                <h2>What it supports</h2>
                <ul className="chip-list grid-badges">
                  {course.helpsWith.map((item) => (
                    <li key={item}>
                      <span className="chip-icon">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {course.courseContent ? (
              <div className="course-block">
                <h2>Course content</h2>
                <ul className="detail-list grid-details">
                  {course.courseContent.map((item) => (
                    <li key={item}>
                      <span className="detail-bullet">◈</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="course-block">
              <h2>Benefits</h2>
              <ul className="detail-list check grid-details">
                {course.benefits.map((item) => (
                  <li key={item}>
                    <span className="detail-check">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {course.meta ? (
              <div className="meta-row grid-meta">
                {course.meta.map((item) => (
                  <div key={item.label} className="meta-pill">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="course-block single-pricing-block">
              <h2>Course Pricing</h2>
              <p className="soft-note">
                Simple, transparent pricing with no hidden charges. Send an enquiry to proceed — no online payments collected on this site.
              </p>
              
              <div className="single-price-card">
                <div className="price-card-header">
                  <div>
                    <span className="badge-pill mini-pill">Launch Special Offer</span>
                    <h3 className="single-price-title">{course.name} Complete Access</h3>
                  </div>
                  <div className="single-price-display">
                    <span className="price-old">{course.launchOffer.original}</span>
                    <span className="price-new">{course.launchOffer.offer}</span>
                  </div>
                </div>

                <div className="lifetime-line">
                  <span className="sparkle-icon">✨</span>
                  <span>Optional Lifetime Validity Add-on: <strong>{course.lifetime.price}</strong></span>
                </div>

                <ul className="price-inclusions-grid">
                  <li><span className="inc-check">✓</span> Comprehensive guided program</li>
                  <li><span className="inc-check">✓</span> 100% money back refund promise (if no effect after process)</li>
                  <li><span className="inc-check">✓</span> Live interactive training & dedicated mentor support</li>
                  <li><span className="inc-check">✓</span> Inclusive of all taxes & study materials</li>
                </ul>

                <div className="price-card-actions">
                  <Link className="btn-primary" to="/contact">
                    {site.common.sendEnquiry}
                    <span className="cta-arrow" aria-hidden="true">→</span>
                  </Link>
                  <a href="https://wa.me/919931552944" target="_blank" rel="noreferrer" className="btn-secondary whatsapp-btn">
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </div>

            <div className="refund-inline">
              <strong>100% refund promise</strong>
              <span>if you see no effect after the guided process.</span>
            </div>
          </div>

          <aside className="course-aside">
            <div className="aside-card sticky-card">
              <h3>Send your enquiry</h3>
              <p>{site.contact.intro}</p>
              <PriceTag
                original={course.launchOffer.original}
                offer={course.launchOffer.offer}
                lifetime={course.lifetime.price}
                compact
              />
              <EnquiryForm defaultProgram={course.name} compact />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default CoursePage;
