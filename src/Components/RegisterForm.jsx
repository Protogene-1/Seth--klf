import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return;
    }
    navigate('/dashboard');
    // Here you can add logic to send data to server
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      backgroundColor: 'var(--bg-main)',
      backgroundImage: `
        radial-gradient(circle at 2px 2px, rgba(0, 0, 0, 0.2) 1px, transparent 0),
        radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.1) 0%, transparent 50%)
      `,
      backgroundSize: '40px 40px, 100% 100%'
    }}>
      <div 
        className="scanline-container"
        style={{ 
          width: '100%',
          maxWidth: '400px', 
          padding: '2.5rem', 
          borderRadius: '0px', 
          backgroundColor: 'var(--bg-card)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 0, 0, 0.3)',
          border: '1px solid var(--border)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Accent Line */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '2px', background: 'linear-gradient(to right, transparent, var(--primary), transparent)' }}></div>

        <h2 style={{ marginBottom: '0.5rem', fontSize: '1.6rem', fontWeight: '900', color: 'var(--text-main)', letterSpacing: '0.05em' }}>ENLISTMENT</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Join the Fleet</p>
        
        {error && <p style={{ color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '0.75rem', borderRadius: '0px', fontSize: '0.75rem', marginBottom: '1rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>{error}</p>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="text"
            name="username"
            placeholder="PILOT CALLSIGN"
            value={formData.username}
            onChange={handleChange}
            required
            style={{ 
              borderRadius: '0px', 
              padding: '0.9rem 1.2rem', 
              backgroundColor: 'rgba(28, 25, 23, 0.8)', 
              border: '1px solid var(--border)', 
              color: 'var(--text-main)',
              fontSize: '0.8rem',
              letterSpacing: '0.05em'
            }}
          />
          <input
            type="email"
            name="email"
            placeholder="SUB-SPACE EMAIL"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ 
              borderRadius: '0px', 
              padding: '0.9rem 1.2rem', 
              backgroundColor: 'rgba(28, 25, 23, 0.8)', 
              border: '1px solid var(--border)', 
              color: 'var(--text-main)',
              fontSize: '0.8rem',
              letterSpacing: '0.05em'
            }}
          />
          <input
            type="password"
            name="password"
            placeholder="SECURITY KEY"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ 
              borderRadius: '0px', 
              padding: '0.9rem 1.2rem', 
              backgroundColor: 'rgba(28, 25, 23, 0.8)', 
              border: '1px solid var(--border)', 
              color: 'var(--text-main)',
              fontSize: '0.8rem',
              letterSpacing: '0.05em'
            }}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="CONFIRM SECURITY KEY"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            style={{ 
              borderRadius: '0px', 
              padding: '0.9rem 1.2rem', 
              backgroundColor: 'rgba(28, 25, 23, 0.8)', 
              border: '1px solid var(--border)', 
              color: 'var(--text-main)',
              fontSize: '0.8rem',
              letterSpacing: '0.05em'
            }}
          />
          <button type="submit" style={{ 
            marginTop: '1.5rem', 
            borderRadius: '0px', 
            padding: '1rem', 
            background: 'var(--primary)',
            color: '#fff',
            fontWeight: '900',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            boxShadow: '0 0 20px rgba(0, 0, 0, 0.5)',
            border: 'none',
            transition: 'all 0.3s ease'
          }}>
            Initialize Profile
          </button>
        </form>
        <p style={{ marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
          ALREADY IN THE FLEET? <a href="/" style={{ fontWeight: '800', color: 'var(--primary)', textDecoration: 'underline' }}>SIGN IN</a>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
