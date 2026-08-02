import EnquiryForm from '../components/EnquiryForm';
import { site } from '../content';

function ContactPage() {
  return (
    <main className="page-main">
      <section className="page-hero-band light-page-hero">
        <div className="section-shell page-hero centered-hero">
          <p className="section-kicker">Contact</p>
          <h1>{site.contact.heading}</h1>
          <p>{site.contact.intro}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-shell contact-layout">
          <div className="contact-side">
            <div className="contact-points">
              <a href={`tel:${site.contact.phone.replace(/\s+/g, '')}`}>{site.contact.phone}</a>
              <a href="https://wa.me/919931552944" target="_blank" rel="noreferrer">
                WhatsApp Enquiry
              </a>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </div>
            <div className="contact-note-card">
              <strong>100% refund promise</strong>
              <p>If you see no effect after the guided process, you get a full refund. This site only collects enquiries.</p>
            </div>
          </div>

          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
