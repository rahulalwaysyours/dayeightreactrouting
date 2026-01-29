import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Demonstrate programmatic navigation after 2 seconds
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="page">
        <h1>✅ Thank You!</h1>
        <p>Your message has been received. Redirecting to home...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>📧 Contact Page</h1>
      <p>This page demonstrates programmatic navigation using <code>useNavigate()</code></p>
      
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message:</label>
          <textarea id="message" rows="4" required></textarea>
        </div>
        <button type="submit">Submit (will redirect to home)</button>
      </form>
    </div>
  );
}

export default Contact;