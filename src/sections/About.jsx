// src/sections/About.jsx
import React from 'react';
import Button from '../components/Button';

const CheckItem = ({ text }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '16px',
    }}
  >
    <div
      style={{
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        background: 'rgba(108,99,255,0.2)',
        border: '1px solid rgba(108,99,255,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px',
        flexShrink: 0,
        marginTop: '2px',
      }}
    >
      ✓
    </div>
    <p style={{ color: '#A0A0B0', fontSize: '16px', lineHeight: '1.6' }}>{text}</p>
  </div>
);

const About = () => {
  const checks = [
    'Trusted by 50,000+ developers and designers worldwide',
    'Deploy globally with one click to 40+ edge locations',
    '24/7 expert support with average response time under 2 minutes',
    'GDPR, SOC2, HIPAA compliant with full audit logs',
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '80px',
            alignItems: 'center',
          }}
        >
          {/* Left - Visual */}
          <div style={{ position: 'relative' }}>
            {/* Main card */}
            <div
              style={{
                background: 'linear-gradient(135deg, #13131A, #1A1A25)',
                border: '1px solid rgba(108,99,255,0.3)',
                borderRadius: '24px',
                padding: '40px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: 'linear-gradient(90deg, #6C63FF, #FF6584)',
                }}
              />
              <div style={{ marginBottom: '24px' }}>
                <div
                  style={{
                    fontSize: '14px',
                    color: '#A0A0B0',
                    marginBottom: '8px',
                  }}
                >
                  Monthly Revenue
                </div>
                <div
                  style={{
                    fontSize: '40px',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  $124,500
                </div>
                <div style={{ color: '#43E97B', fontSize: '14px', marginTop: '4px' }}>
                  ↑ 23% from last month
                </div>
              </div>

              {/* Mini chart bars */}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', height: '80px' }}>
                {[40, 60, 45, 70, 55, 80, 65, 90, 75, 100, 85, 95].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${h}%`,
                      background:
                        i === 11
                          ? 'linear-gradient(180deg, #6C63FF, #FF6584)'
                          : 'rgba(108,99,255,0.3)',
                      borderRadius: '4px 4px 0 0',
                      transition: 'all 0.3s',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '-20px',
                right: '-20px',
                background: '#13131A',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'rgba(67,233,123,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                }}
              >
                👥
              </div>
              <div>
                <div style={{ fontWeight: '700', fontSize: '18px' }}>+2,400</div>
                <div style={{ color: '#A0A0B0', fontSize: '13px' }}>New users today</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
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
              🏆 About Us
            </div>

            <h2
              style={{
                fontSize: 'clamp(28px, 4vw, 48px)',
                fontWeight: '800',
                letterSpacing: '-1px',
                lineHeight: '1.2',
                marginBottom: '20px',
              }}
            >
              We're on a mission to{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                democratize
              </span>{' '}
              great software
            </h2>

            <p
              style={{
                color: '#A0A0B0',
                fontSize: '17px',
                lineHeight: '1.8',
                marginBottom: '32px',
              }}
            >
              Founded in 2021, we've helped thousands of teams build and ship
              incredible products. We believe great tools should be accessible
              to everyone, regardless of team size or budget.
            </p>

            {checks.map((text, i) => (
              <CheckItem key={i} text={text} />
            ))}

            <div style={{ marginTop: '36px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Button variant="primary" size="md">
                Our Story →
              </Button>
              <Button variant="secondary" size="md">
                Meet the Team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;