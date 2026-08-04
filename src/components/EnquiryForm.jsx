import { useState } from 'react';
import { site } from '../content';

function EnquiryForm({ defaultProgram = '', compact = false }) {
  const copy = site.common;
  const [status, setStatus] = useState('idle');

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      `Name: ${formData.get('name') || ''}`,
      `Email: ${formData.get('email') || ''}`,
      `Phone: ${formData.get('phone') || ''}`,
      `City: ${formData.get('city') || ''}`,
      `Program: ${formData.get('program') || ''}`,
      `Message: ${formData.get('message') || ''}`,
    ].join('\n');

    const mailtoUrl = `mailto:hello@neurospark.in?subject=${encodeURIComponent('New Course Enquiry')}&body=${encodeURIComponent(message)}`;
    setStatus('sent');
    window.location.href = mailtoUrl;
  };

  return (
    <form className={`contact-form ${compact ? 'compact-form' : ''}`} onSubmit={handleSubmit}>
      <label>
        {copy.name}
        <input name="name" type="text" placeholder="Your name" required />
      </label>
      <label>
        {copy.phone}
        <input name="phone" type="tel" placeholder="+91" required />
      </label>
      <label>
        {copy.email}
        <input name="email" type="email" placeholder="Your email" required />
      </label>
      <label>
        {copy.city}
        <input name="city" type="text" placeholder="Your city" required />
      </label>
      <label className="full-width">
        {copy.program}
        <select name="program" required defaultValue={defaultProgram || ''}>
          <option value="" disabled>
            Choose a program
          </option>
          {site.contact.programs.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      {!compact ? (
        <label className="full-width">
          {copy.message}
          <textarea name="message" rows="3" placeholder={copy.messagePlaceholder} />
        </label>
      ) : (
        <input type="hidden" name="message" value="Please contact me about this course." />
      )}

      <div className="form-actions full-width">
        <button className="btn-primary" type="submit">
          {copy.submitEnquiry}
          <span className="cta-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
      <p className="form-note full-width">This site collects enquiries only — no online payments. Your message opens in Email.</p>
      {status === 'sent' ? (
        <p className="form-success full-width">
          {site.contact.successTitle}: {site.contact.successBody}
        </p>
      ) : null}
    </form>
  );
}

export default EnquiryForm;
