// src/components/Button.jsx
import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  className = '',
  icon,
}) => {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontFamily: 'Inter, sans-serif',
    fontWeight: '600',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, #6C63FF 0%, #FF6584 100%)',
      color: '#FFFFFF',
      boxShadow: '0 4px 20px rgba(108, 99, 255, 0.4)',
    },
    secondary: {
      background: 'transparent',
      color: '#FFFFFF',
      border: '1px solid rgba(255,255,255,0.2)',
    },
    outline: {
      background: 'transparent',
      color: '#6C63FF',
      border: '2px solid #6C63FF',
    },
  };

  const sizes = {
    sm: { padding: '8px 20px', fontSize: '14px' },
    md: { padding: '12px 28px', fontSize: '16px' },
    lg: { padding: '16px 36px', fontSize: '18px' },
  };

  const style = {
    ...baseStyles,
    ...variants[variant],
    ...sizes[size],
  };

  const handleHover = (e, isEnter) => {
    if (variant === 'primary') {
      e.currentTarget.style.transform = isEnter ? 'translateY(-2px)' : 'translateY(0)';
      e.currentTarget.style.boxShadow = isEnter
        ? '0 8px 30px rgba(108, 99, 255, 0.6)'
        : '0 4px 20px rgba(108, 99, 255, 0.4)';
    } else {
      e.currentTarget.style.transform = isEnter ? 'translateY(-2px)' : 'translateY(0)';
      e.currentTarget.style.background = isEnter ? 'rgba(108,99,255,0.1)' : 'transparent';
    }
  };

  if (href) {
    return (
      <a
        href={href}
        style={style}
        onMouseEnter={(e) => handleHover(e, true)}
        onMouseLeave={(e) => handleHover(e, false)}
        className={className}
      >
        {icon && icon}
        {children}
      </a>
    );
  }

  return (
    <button
      style={style}
      onClick={onClick}
      onMouseEnter={(e) => handleHover(e, true)}
      onMouseLeave={(e) => handleHover(e, false)}
      className={className}
    >
      {icon && icon}
      {children}
    </button>
  );
};

export default Button;