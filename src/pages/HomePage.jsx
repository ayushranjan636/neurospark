import { Link } from 'react-router-dom';
import Marquee from '../components/Marquee';
import PriceTag from '../components/PriceTag';
import { site } from '../content';

function HomePage() {
  const home = site.home;

  return (
    <main id="home">
      <section className="hero light-hero centered-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-grid-nodes" aria-hidden="true" />
        <div className="hero-orb hero-orb-orange" aria-hidden="true" />
        <div className="hero-orb hero-orb-blue" aria-hidden="true" />

        <div className="section-shell hero-center-shell">
          <div className="hero-copy-panel">
            <p className="hero-eyebrow">
              <span className="badge-pill">{home.eyebrow}</span>
            </p>

            <p className="hero-brand">{home.brandLine}</p>

            <h1 className="hero-title">
              <span className="hero-title-lead">{home.titleLead}</span>{' '}
              <span className="hero-title-accent">{home.titleAccent}</span>
            </h1>

            <p className="hero-text">{home.description}</p>

            <div className="hero-actions">
              <Link className="btn-primary" to="/contact">
                {home.ctas[0]}
                <span className="cta-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link className="btn-secondary" to="/courses">
                {home.ctas[1]}
              </Link>
            </div>
          </div>
        </div>

        <Marquee items={home.marqueeTop} className="hero-marquee" />
      </section>

      <section className="trust-strip">
        <div className="section-shell trust-row-clean">
          {home.trust.map((item) => (
            <div key={item} className="trust-badge-grid">
              <span className="trust-icon" aria-hidden="true">✦</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad tight" id="courses">
        <div className="section-shell">
          <div className="section-center">
            <p className="section-kicker">Courses</p>
            <h2>{home.coursesHeading}</h2>
            <p>{home.coursesIntro}</p>
          </div>

          <div className="course-pair clean-courses">
            {home.courses.map((course) => (
              <Link key={course.slug} to={`/courses/${course.slug}`} className="course-tile clean-tile">
                <div className="course-tile-top">
                  <h3>{course.name}</h3>
                  <span className="tile-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
                <p>{course.blurb}</p>
                <PriceTag original={course.original} offer={course.offer} compact />
                <span className="text-link">{site.common.viewCourse}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="promise-band">
        <div className="section-shell promise-inner">
          <h2>{home.promise.title}</h2>
          <p>{home.promise.body}</p>
          <Link className="btn-primary" to="/contact">
            Send Enquiry
            <span className="cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>

      <section className="section-pad tight" id="pricing">
        <div className="section-shell offer-simple">
          <div>
            <p className="section-kicker">Pricing</p>
            <h2>{home.offerHeading}</h2>
            <p>{home.offerIntro}</p>
          </div>
          <div className="offer-prices">
            <div>
              <span className="price-old">₹6,999</span>
              <span className="price-new">₹1,199</span>
              <span className="offer-label">Course</span>
            </div>
            <div>
              <span className="price-new">₹299</span>
              <span className="offer-label">Lifetime</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad team-section" id="team">
        <div className="section-shell">
          <div className="section-center">
            <p className="section-kicker">{site.about.teamEyebrow}</p>
            <h2>{site.about.teamHeading}</h2>
          </div>

          <div className="team-grid">
            {site.about.team.map((member) => (
              <article key={member.name} className="team-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', borderLeft: 'none' }}>
                {member.image ? (
                  <div className="team-photo-container" style={{ width: '100%', aspectRatio: '1/1', borderRadius: '12px', overflow: 'hidden', marginBottom: '1.5rem', border: '4px solid var(--color-bg)' }}>
                    <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'top center' }} />
                  </div>
                ) : (
                  <div className="team-avatar" aria-hidden="true">
                    {member.initials}
                  </div>
                )}
                <div className="team-copy" style={{ textAlign: 'center', width: '100%' }}>
                  <h3 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{member.name}</h3>
                  <p className="team-role" style={{ color: 'var(--color-orange)', fontWeight: '600', marginBottom: '1rem', fontSize: '1.1rem' }}>{member.role}</p>
                  <p style={{ lineHeight: '1.6', fontSize: '1rem' }}>{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section section-pad tight">
        <div className="section-shell faq-narrow">
          <div className="section-center">
            <p className="section-kicker">FAQs</p>
            <h2>Quick answers</h2>
          </div>
          <div className="faq-list">
            {home.faqs.map((faq) => (
              <details key={faq.question} open={faq.open}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
