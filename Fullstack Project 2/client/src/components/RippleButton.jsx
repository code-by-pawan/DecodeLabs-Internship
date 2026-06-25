import React, { useState, useEffect } from 'react';

const RippleButton = ({ children, className = '', onClick, type = 'button', disabled = false, ...props }) => {
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    if (ripples.length > 0) {
      const cleanup = setTimeout(() => {
        setRipples([]);
      }, 600);
      return () => clearTimeout(cleanup);
    }
  }, [ripples]);

  const createRipple = (event) => {
    if (disabled) return;
    
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const newRipple = {
      key: Math.random().toString(36).substring(2, 9),
      style: {
        width: size,
        height: size,
        left: x,
        top: y
      }
    };

    setRipples((prev) => [...prev, newRipple]);
    
    if (onClick) {
      onClick(event);
    }
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={createRipple}
      className={`relative overflow-hidden cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none transition-all duration-300 ${className}`}
      {...props}
    >
      {ripples.map((ripple) => (
        <span key={ripple.key} className="animate-ripple" style={ripple.style} />
      ))}
      <span className="relative z-10 flex items-center justify-center gap-2 pointer-events-none w-full h-full justify-inherit align-inherit">
        {children}
      </span>
    </button>
  );
};

export default RippleButton;
