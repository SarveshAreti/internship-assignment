// src/sections/Testimonials.jsx
import React, { useState } from 'react';
import Card from '../components/Card';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at TechFlow',
    avatar: 'SC',
    avatarColor: '#6C63FF',
    quote:
      'Axiom completely transformed how our team builds products. We shipped 3x faster in just the first month. The AI features alone saved us 20 hours per week.',
    rating: 5,
    company: 'TechFlow',
  },
  {
    name: 'Marcus Johnson',
    role: 'Lead Developer at Pixel',
    avatar: 'MJ',
    avatarColor: '#FF6584',
    quote:
      "The best development platform I've ever used. The integrations are seamless, the UI is stunning, and the support team responds in minutes. Absolutely worth every penny.",
    rating: 5,
    company: 'Pixel Studios',
  },
  {
    name: 'Priya Sharma',
    role: 'Product Manager at Scale',
    avatar: 'PS',
    avatarColor: '#43E97B',
    quote:
      'Finally, a tool that bridges the gap between design and development. Our designers and devs are finally speaking the same language. Game changer!',
    rating: 5,
    company: 'Scale Inc.',
  },
  {
    name: 'David Kim',
    role: 'Founder at LaunchPad',
    avatar: 'DK',
    avatarColor: '#00D4FF',
    quote:
      'As a solo founder, Axiom gives me the power of an entire engineering team. I built and launched my SaaS in 2 weeks. The templates are incredible.',
    rating: 5,
    company: 'LaunchPad',
  },
  {
    name: 'Emma Wilson',
    role: 'Design Lead at Craft',
    avatar: 'EW',
    avatarColor: '#FF8C42',
    quote:
      'The design system is absolutely gorgeous. Our product looks 10x better and we barely had to write any custom CSS. The component library is world-class.',
    rating: 5,
    company: 'Craft Agency',
  },
  {
    name: 'Alex Rodriguez',
    role: 'VP Engineering at Grow',
    avatar: 'AR',
    avatarColor: '#FFD700',
    quote:
      'We migrated our entire stack to Axiom in 3 days. Zero downtime, incredible performance, and the analytics dashboard is beautiful. Highly recommend!',
    rating: 5,
    company: 'Grow.io',
  },
];

const StarRating = ({ rating }) => (
  <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
    {[...Array(rating)].map((_, i) => (
      <span key={i} style={{ color: '#FFD700', fontSize: '18px' }}>
        ★
      </span>
    ))}
  </div>
);

const TestimonialCard = ({ testimonial }) => (
  <Card style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <StarRating rating={testimonial.rating} />
    <p
      style={{
        color: '#C0C0D0',
        fontSize: '15px',
        lineHeight: '1.8',
        flex: 1,
        marginBottom: '24px',
        fontStyle: 'italic',
      }}
    >
      "{testimonial.quote}"
    </p>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          background: testimonial.avatarColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '700',
          fontSize: '16px',
          color: '#fff',
          flexShrink: 0,
        }}
      >
        {testimonial.avatar}
      </div>
      <div>
        <div style={{ fontWeight: '600', fontSize: '15px' }}>{testimonial.name}</div>
        <div style={{ color: '#606070', fontSize: '13px' }}>{testimonial.role}</div>
      </div>
    </div>
  </Card>
);

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '72px' }}>
          <div
            style={{
              display: 'inline-block',
              padding: '6px 16px',
              background: 'rgba(255,101,132,0.15)',
              border: '1px solid rgba(255,101,132,0.3)',
              borderRadius: '50px',
              color: '#FF6584',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '20px',
            }}
          >
            💬 Testimonials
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
            Loved by{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              thousands
            </span>{' '}
            of teams
          </h2>
          <p
            style={{
              color: '#A0A0B0',
              fontSize: '18px',
              maxWidth: '500px',
              margin: '0 auto',
            }}
          >
            Don't just take our word for it — here's what real users say.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </div>

        {/* Trust bar */}
        <div
          style={{
            marginTop: '64px',
            padding: '32px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '48px',
            flexWrap: 'wrap',
          }}
        >
          {['Google', 'Meta', 'Stripe', 'Vercel', 'Linear', 'Notion'].map((brand) => (
            <div
              key={brand}
              style={{
                color: '#606070',
                fontSize: '20px',
                fontWeight: '700',
                letterSpacing: '1px',
                transition: 'color 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => (e.target.style.color = '#A0A0B0')}
              onMouseLeave={(e) => (e.target.style.color = '#606070')}
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;