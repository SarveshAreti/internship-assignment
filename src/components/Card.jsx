// src/components/Card.jsx
import React, { useState } from 'react';

const Card = ({ children, className = '', style = {}, hoverable = true }) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyle = {
    background: '#13131A',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '20px',
    padding: '32px',
    transition: 'all 0.3s ease',
    ...(hoverable && isHovered
      ? {
          transform: 'translateY(-6px)',
          borderColor: 'rgba(108,99,255,0.4)',
          boxShadow: '0 20px 60px rgba(108,99,255,0.15)',
          background: '#1A1A25',
        }
      : {}),
    ...style,
  };

  return (
    <div
      style={cardStyle}
      className={className}
      onMouseEnter={() => hoverable && setIsHovered(true)}
      onMouseLeave={() => hoverable && setIsHovered(false)}
    >
      {children}
    </div>
  );
};

export default Card;