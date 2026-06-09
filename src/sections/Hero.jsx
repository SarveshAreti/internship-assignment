// src/sections/Hero.jsx
import React, { useEffect, useState } from 'react';
import Button from '../components/Button';

const FloatingShape = ({ style }) => (
  <div
    style={{
      position: 'absolute',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(255,101,132,0.15))',
      filter: 'blur(60px)',
      animation: 'float 6s ease-in-out infinite',
      ...style,
    }}
  />
);

const StatCard = ({ number, label }) => {
  const [count, setCount] = useState(0);
  const target = parseInt(number);

  useEffect(() => {
    let start = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 40);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <div
      style={{
        textAlign: 'center',
        padding: '20px 28px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '16px',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div
        style={{
          fontSize: '32px',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {count}
        {number.includes('K') ? 'K+' : number.includes('%') ? '%' : '+'}
      </div>
      <div style={{ color: '#A0A0B0', fontSize: '14px', marginTop: '4px' }}>{label}</div>
    </div>
  );
};

const Hero = () => {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '100px',
      }}
    >
      {/* Background shapes */}
      <FloatingShape style={{ width: '500px', height: '500px', top: '-100px', right: '-100px' }} />
      <FloatingShape style={{ width: '300px', height: '300px', bottom: '100px', left: '-50px', animationDelay: '3s' }} />

      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            background: 'rgba(108,99,255,0.15)',
            border: '1px solid rgba(108,99,255,0.3)',
            borderRadius: '50px',
            marginBottom: '28px',
            fontSize: '14px',
            color: '#A0A0FF',
            fontWeight: '500',
          }}
        >
          <span style={{ fontSize: '16px' }}>🚀</span>
          New: AI-powered dashboard is here
          <span
            style={{
              background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
              padding: '2px 10px',
              borderRadius: '50px',
              color: '#fff',
              fontSize: '12px',
            }}
          >
            New
          </span>
        </div>

        {/* Heading */}
        <h1
          style={{
            fontSize: 'clamp(40px, 7vw, 80px)',
            fontWeight: '900',
            lineHeight: '1.1',
            letterSpacing: '-2px',
            maxWidth: '800px',
            marginBottom: '28px',
          }}
        >
          Build Faster.{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #6C63FF 0%, #FF6584 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Ship Smarter.
          </span>
          <br />
          Grow Together.
        </h1>

        {/* Subheading */}
        <p
          style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            color: '#A0A0B0',
            maxWidth: '580px',
            marginBottom: '44px',
            lineHeight: '1.8',
          }}
        >
          The all-in-one platform that empowers teams to design, develop, and
          deploy beautiful products — faster than ever before.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
            marginBottom: '64px',
          }}
        >
          <Button variant="primary" size="lg">
            🎉 Start for Free
          </Button>
          <Button variant="secondary" size="lg">
            ▶ Watch Demo
          </Button>
        </div>

        {/* Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '16px',
            maxWidth: '600px',
          }}
        >
          <StatCard number="50K" label="Active Users" />
          <StatCard number="99" label="Uptime %" />
          <StatCard number="200" label="Integrations" />
          <StatCard number="4.9" label="Rating" />
        </div>
      </div>

      {/* Keyframe animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;