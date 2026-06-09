// src/sections/Features.jsx
import React from 'react';
import Card from '../components/Card';

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description:
      'Built for speed from the ground up. Our optimized infrastructure ensures sub-100ms response times globally.',
    color: '#FFD700',
    bg: 'rgba(255,215,0,0.1)',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description:
      'Bank-grade encryption, SOC2 compliance, and advanced access controls keep your data protected.',
    color: '#43E97B',
    bg: 'rgba(67,233,123,0.1)',
  },
  {
    icon: '🎨',
    title: 'Beautiful Design',
    description:
      'Stunning UI components and design system that makes your product look world-class from day one.',
    color: '#6C63FF',
    bg: 'rgba(108,99,255,0.1)',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description:
      'Deep insights into user behavior, performance metrics, and business KPIs in real-time.',
    color: '#FF6584',
    bg: 'rgba(255,101,132,0.1)',
  },
  {
    icon: '🔄',
    title: '200+ Integrations',
    description:
      'Connect with your favorite tools — Slack, GitHub, Jira, Figma, and hundreds more.',
    color: '#00D4FF',
    bg: 'rgba(0,212,255,0.1)',
  },
  {
    icon: '🤖',
    title: 'AI Powered',
    description:
      'Smart automation, intelligent suggestions, and AI-driven insights to supercharge your workflow.',
    color: '#FF8C42',
    bg: 'rgba(255,140,66,0.1)',
  },
];

const FeatureCard = ({ feature, index }) => (
  <Card style={{ height: '100%' }}>
    <div
      style={{
        width: '56px',
        height: '56px',
        borderRadius: '16px',
        background: feature.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '28px',
        marginBottom: '20px',
        border: `1px solid ${feature.color}30`,
      }}
    >
      {feature.icon}
    </div>
    <h3
      style={{
        fontSize: '20px',
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: '12px',
      }}
    >
      {feature.title}
    </h3>
    <p
      style={{
        color: '#A0A0B0',
        fontSize: '15px',
        lineHeight: '1.7',
      }}
    >
      {feature.description}
    </p>
    <div
      style={{
        marginTop: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        color: feature.color,
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
      }}
    >
      Learn more →
    </div>
  </Card>
);

const Features = () => {
  return (
    <section id="features" className="section-padding">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '72px' }}>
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
            ✨ Features
          </div>
          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: '800',
              letterSpacing: '-1px',
              marginBottom: '20px',
              lineHeight: '1.1',
            }}
          >
            Everything you need to{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              succeed
            </span>
          </h2>
          <p
            style={{
              color: '#A0A0B0',
              fontSize: '18px',
              maxWidth: '500px',
              margin: '0 auto',
              lineHeight: '1.7',
            }}
          >
            Powerful features designed to help modern teams move faster and build better.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;