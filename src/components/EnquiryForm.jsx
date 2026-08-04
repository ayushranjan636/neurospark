import { useState } from 'react';
import { site } from '../content';

function EnquiryForm({ defaultProgram = '', compact = false }) {
  const copy = site.common;
  const [status, setStatus] = useState('idle');

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    
    // Google Apps Script Web App URL
    const scriptUrl = 'https://script.google.com/macros/s/AKfycbzLKg024h4d9CpDVeEbDAS_1P0Pk_-yyybbdRk5Omm-aRIot00Xor5fCHXJDvEpVpgrnQ/exec';
    
    formData.append('type', 'enquiry');
    setStatus('loading');

    // Make the request to Google Apps Script
    fetch(scriptUrl, {
      method: 'POST',
      body: formData,
      mode: 'no-cors'
    })
      .then(() => {
        setStatus('sent');
        form.reset();
      })
      .catch((error) => {
        console.error('Error submitting form', error);
        setStatus('error');
      });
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
        <button className="btn-primary" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Submitting...' : copy.submitEnquiry}
          <span className="cta-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
      <p className="form-note full-width">Your enquiry will be securely submitted to our team.</p>
      {status === 'sent' && (
        <p className="form-success full-width">
          Enquiry submitted successfully! We will contact you soon.
        </p>
      )}
      {status === 'error' && (
        <p className="form-error full-width" style={{ color: 'red' }}>
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}

export default EnquiryForm;
