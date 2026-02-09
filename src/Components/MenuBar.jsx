import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MenuBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav style={{ position: 'relative' }}>
      <button 
        onClick={toggleMenu} 
        style={{ 
          background: 'rgba(0, 0, 0, 0.2)', 
          border: '1px solid var(--border)', 
          padding: '8px 12px',
          borderRadius: '0px',
          fontSize: '14px', 
          fontWeight: '800',
          cursor: 'pointer', 
          color: 'var(--text-main)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.2s'
        }}
        onMouseOver={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.4)'}
        onMouseOut={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.2)'}
      >
        MENU
      </button>
      {isOpen && (
        <ul style={{ 
          listStyle: 'none', 
          padding: '0.5rem', 
          margin: '0.75rem 0 0 0', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '2px',
          backgroundColor: 'var(--bg-card)',
          position: 'absolute',
          left: 0,
          top: '100%',
          minWidth: '200px',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          zIndex: 1000,
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.7)',
        }}>
          {[
            { name: 'Home', href: '#home' },
            { name: 'About', href: '#about' },
            { name: 'Team', href: '#team' },
            { name: 'Contact', href: '#contact' }
          ].map((item, i) => (
            <li key={i}>
              <a 
                href={item.href} 
                style={{ 
                  color: 'var(--text-main)', 
                  textDecoration: 'none', 
                  fontWeight: '500',
                  padding: '0.75rem 1rem',
                  display: 'block',
                  borderRadius: '0px',
                  transition: 'background 0.2s, color 0.2s'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = 'var(--bg-main)';
                  e.target.style.color = 'var(--primary)';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = 'var(--text-main)';
                }}
              >
                {item.name}
              </a>
            </li>
          ))}
          <li style={{ borderTop: '1px solid var(--border)', marginTop: '0.5rem', paddingTop: '0.5rem' }}>
            <Link 
              to="/" 
              style={{ 
                color: '#ef4444', 
                textDecoration: 'none', 
                fontWeight: '600',
                padding: '0.75rem 1rem',
                display: 'block',
                borderRadius: '0px',
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              Logout
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default MenuBar;
