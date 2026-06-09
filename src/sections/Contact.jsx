// src/sections/Contact.jsx
import React, { useState } from 'react';
import Button from '../components/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const inputStyle = {
    width: '100%',
    padding: '14px 18px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: '#FFFFFF',
    fontSize: '15px',
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    transition: 'border-color 0.3s',
    boxSizing: 'border-box',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(108,99,255,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            maxWidth: '640px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '6px 16px',
              background: 'rgba(108,99,255,0.15)',
              border: '1px solid rgba(108,99,255,0.3)',
              borderRadius: '50px',
              color: '#A0A0FF',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '20px',
            }}
          >
            📬 Contact
          </div>

          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontWeight: '800',
              letterSpacing: '-1px',
              marginBottom: '16px',
            }}
          >
            Get in{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Touch
            </span>
          </h2>

          <p
            style={{
              color: '#A0A0B0',
              fontSize: '17px',
              marginBottom: '48px',
              lineHeight: '1.7',
            }}
          >
            Have questions? We'd love to hear from you. Send us a message and
            we'll respond within 2 hours.
          </p>

          {submitted ? (
            <div
              style={{
                padding: '48px',
                background: 'rgba(67,233,123,0.1)',
                border: '1px solid rgba(67,233,123,0.3)',
                borderRadius: '20px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
              <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
                Message Sent!
              </h3>
              <p style={{ color: '#A0A0B0' }}>
                We'll get back to you within 2 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                background: '#13131A',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '24px',
                padding: '40px',
                textAlign: 'left',
              }}
            >
              <div style={{ marginBottom: '20px' }}>
                <label
                  style={{
                    display: 'block',
                    color: '#A0A0B0',
                    fontSize: '14px',
                    fontWeight: '500',
                    marginBottom: '8px',
                  }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = 'rgba(108,99,255,0.5)')
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = 'rgba(255,255,255,0.1)')
                  }
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label
                  style={{
                    display: 'block',
                    color: '#A0A0B0',
                    fontSize: '14px',
                    fontWeight: '500',
                    marginBottom: '8px',
                  }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = 'rgba(108,99,255,0.5)')
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = 'rgba(255,255,255,0.1)')
                  }
                />
              </div>

              <div style={{ marginBottom: '28px' }}>
                <label
                  style={{
                    display: 'block',
                    color: '#A0A0B0',
                    fontSize: '14px',
                    fontWeight: '500',
                    marginBottom: '8px',
                  }}
                >
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  style={{ ...inputStyle, resize: 'vertical' }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = 'rgba(108,99,255,0.5)')
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = 'rgba(255,255,255,0.1)')
                  }
                />
              </div>

              <Button variant="primary" size="lg" style={{ width: '100%' }}>
                Send Message 🚀
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;