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

  const isMPower = course.slug === 'powerxb';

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

            <div className="course-block">
              <h2>Course Pricing & Tiers</h2>
              <p className="soft-note">
                Simple, transparent pricing with no hidden charges. Send an enquiry to proceed — no online payments collected on this site.
              </p>
              
              <div className="tiers-grid" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '1.5rem' }}>
                {course.tiers.map((tier, index) => (
                  <div key={index} className="single-price-card">
                    <div className="price-card-header" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <h3 className="single-price-title">{tier.name}</h3>
                      {tier.description && <p style={{ fontSize: '0.95rem', color: 'var(--color-dark-soft)' }}>{tier.description}</p>}
                    </div>

                    <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {tier.duration && (
                        <div>
                          <strong>Duration: </strong> {tier.duration}
                        </div>
                      )}
                      {tier.time && (
                        <div>
                          <strong>Time: </strong> {tier.time}
                        </div>
                      )}
                      <div style={{ padding: '1rem', background: 'var(--color-bg)', borderRadius: '8px' }}>
                        <div style={{ marginBottom: '0.5rem' }}>
                          <strong>Batch Price: </strong> 
                          <span style={{ textDecoration: 'line-through', color: 'var(--color-dark-soft)', marginRight: '0.5rem' }}>{tier.batchOriginal}</span> 
                          <span style={{ color: 'var(--color-orange)', fontWeight: 'bold' }}>Rs. 1199/-</span> 
                          <span> (Inclusive of all Taxes)</span>
                        </div>
                        <div>
                          <strong>Premium Services / One-On-One Training: </strong> 
                          <span style={{ textDecoration: 'line-through', color: 'var(--color-dark-soft)', marginRight: '0.5rem' }}>{tier.premiumOriginal}</span> 
                          <span style={{ color: 'var(--color-orange)', fontWeight: 'bold' }}>Rs. 1199/-</span> 
                          <span> (Inclusive of all Taxes)</span>
                        </div>
                      </div>
                    </div>

                    <div className="price-card-actions" style={{ marginTop: '1.5rem' }}>
                      <Link className="btn-primary" to="/contact">
                        {site.common.sendEnquiry}
                        <span className="cta-arrow" aria-hidden="true">→</span>
                      </Link>
                      <a href="https://wa.me/919523379924" target="_blank" rel="noreferrer" className="btn-secondary whatsapp-btn">
                        WhatsApp Enquiry
                      </a>
                    </div>
                  </div>
                ))}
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
