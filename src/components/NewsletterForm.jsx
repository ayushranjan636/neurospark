import { useState } from 'react';

function NewsletterForm() {
  const [status, setStatus] = useState('idle');

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    
    // Google Apps Script Web App URL
    const scriptUrl = 'https://script.google.com/macros/s/AKfycbzLKg024h4d9CpDVeEbDAS_1P0Pk_-yyybbdRk5Omm-aRIot00Xor5fCHXJDvEpVpgrnQ/exec';
    
    formData.append('type', 'newsletter');
    setStatus('loading');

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
        console.error('Error submitting newsletter form', error);
        setStatus('error');
      });
  };

  return (
    <div className="newsletter-block" style={{ marginTop: '2rem' }}>
      <h3 style={{ marginBottom: '10px' }}>Join our Newsletter</h3>
      <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginBottom: '15px' }}>
        Get the latest brain training tips and exclusive offers straight to your inbox.
      </p>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
        <input 
          type="email" 
          name="email" 
          placeholder="Enter your email" 
          required 
          style={{ flex: 1, padding: '12px 14px', borderRadius: '12px', border: '1px solid rgba(23, 50, 79, 0.12)', outline: 'none' }}
        />
        <button 
          type="submit" 
          className="btn-primary" 
          disabled={status === 'loading'}
          style={{ padding: '12px 18px', borderRadius: '12px' }}
        >
          {status === 'loading' ? '...' : 'Subscribe'}
        </button>
      </form>
      {status === 'sent' && <p style={{ color: '#25d366', marginTop: '8px', fontSize: '0.9rem', fontWeight: 'bold' }}>Subscribed successfully!</p>}
      {status === 'error' && <p style={{ color: 'red', marginTop: '8px', fontSize: '0.9rem' }}>Something went wrong. Try again.</p>}
    </div>
  );
}

export default NewsletterForm;
