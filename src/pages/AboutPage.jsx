import { Link } from 'react-router-dom';
import { site } from '../content';

function AboutPage() {
  const about = site.about;

  return (
    <main className="page-main">
      <section className="page-hero-band light-page-hero">
        <div className="section-shell page-hero centered-hero">
          <p className="section-kicker">About</p>
          <h1>
            About <span className="text-orange">NeuroSpark</span>
          </h1>
          <p>{about.intro}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-shell about-clean">
          <article className="about-panel light">
            <p className="section-kicker">Mission</p>
            <h2>Practical. Calm. Effective.</h2>
            <p>{about.mission}</p>
          </article>

          <article className="about-panel soft-dark">
            <p className="section-kicker light">What stands out</p>
            <ul className="detail-list check">
              {about.points.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        <div className="section-shell values-row">
          {about.values.map((item) => (
            <div key={item} className="value-simple">
              <span className="service-dot" aria-hidden="true" />
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad team-section">
        <div className="section-shell">
          <div className="section-center">
            <p className="section-kicker">{about.teamEyebrow}</p>
            <h2>{about.teamHeading}</h2>
          </div>

          <div className="team-grid">
            {about.team.map((member, index) => (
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

      <section className="section-pad">
        <div className="section-shell page-cta-row center">
          <Link className="btn-primary" to="/contact">
            {site.common.bookConsultation}
            <span className="cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
