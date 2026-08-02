import { Link } from 'react-router-dom';
import PriceTag from '../components/PriceTag';
import { courses, site } from '../content';

function CoursesPage() {
  const list = Object.values(courses);

  return (
    <main className="page-main">
      <section className="page-hero-band light-page-hero">
        <div className="section-shell page-hero centered-hero">
          <p className="section-kicker">Courses</p>
          <h1>Choose your path</h1>
          <p>Two signature programs. Open either course for full details, then send an enquiry — no payments on this site.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-shell course-pair">
          {list.map((course) => (
            <Link key={course.slug} to={`/courses/${course.slug}`} className="course-tile">
              <div className="course-tile-top">
                <h3>{course.name}</h3>
                <span className="tile-arrow" aria-hidden="true">
                  →
                </span>
              </div>
              <p>{course.tagline}</p>
              <PriceTag
                original={course.launchOffer.original}
                offer={course.launchOffer.offer}
                lifetime={course.lifetime.price}
                compact
              />
              <span className="text-link">{site.common.viewCourse}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default CoursesPage;
