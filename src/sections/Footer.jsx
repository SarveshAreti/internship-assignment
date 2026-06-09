// src/sections/Footer.jsx
import React from 'react';

const Footer = () => {
  const links = {
    Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Resources: ['Documentation', 'Tutorials', 'Support', 'API'],
    Legal: ['Privacy', 'Terms', 'Cookies', 'Licenses'],
  };

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '80px 0 40px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr repeat(4, 1fr)',
            gap: '48px',
            marginBottom: '64px',
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                  fontWeight: '800',
                  color: '#fff',
                }}
              >
                A
              </div>
              <span
                style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Axiom
              </span>
            </div>
            <p
              style={{
                color: '#606070',
                fontSize: '15px',
                lineHeight: '1.7',
                maxWidth: '260px',
                marginBottom: '24px',
              }}
            >
              The platform that empowers teams to build beautiful products faster.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {['𝕏', 'in', 'gh', '▶'].map((icon, i) => (
                <div
                  key={i}
                  style={{
                    width: '36px',
                    height: '36px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: '#A0A0B0',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(108,99,255,0.2)';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.color = '#A0A0B0';
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4
                style={{
                  color: '#FFFFFF',
                  fontWeight: '600',
                  fontSize: '15px',
                  marginBottom: '20px',
                }}
              >
                {category}
              </h4>
              {items.map((item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    display: 'block',
                    color: '#606070',
                    textDecoration: 'none',
                    fontSize: '14px',
                    marginBottom: '12px',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#A0A0B0')}
                  onMouseLeave={(e) => (e.target.style.color = '#606070')}
                >
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <p style={{ color: '#404050', fontSize: '14px' }}>
            © 2024 Axiom. All rights reserved. Made with ❤️
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  color: '#404050',
                  textDecoration: 'none',
                  fontSize: '13px',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#A0A0B0')}
                onMouseLeave={(e) => (e.target.style.color = '#404050')}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;