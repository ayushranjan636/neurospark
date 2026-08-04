import { useEffect, useState } from 'react';
import EnquiryForm from './EnquiryForm';

function PopupForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup after 3 seconds of landing
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <button 
        className="floating-enquiry-btn" 
        onClick={() => setIsOpen(true)}
        aria-label="Open Enquiry Form"
      >
        <span className="floating-enquiry-text">Enquiry Now</span>
      </button>

      {isOpen && (
        <div className="popup-overlay" onClick={() => setIsOpen(false)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setIsOpen(false)} aria-label="Close">
              &times;
            </button>
            <div className="popup-header">
              <h2>Enquiry Now</h2>
              <p>Fill in the details below and our expert will get in touch.</p>
            </div>
            <EnquiryForm />
          </div>
        </div>
      )}
    </>
  );
}

export default PopupForm;
