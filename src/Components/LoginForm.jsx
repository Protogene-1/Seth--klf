import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Login successful!');
    navigate('/dashboard');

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
          maxWidth: '350px', 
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
        
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '2px', background: 'linear-gradient(to right, transparent, var(--primary), transparent)' }}></div>

        <h2 style={{ marginBottom: '0.5rem', fontSize: '1.6rem', fontWeight: '900', color: 'var(--text-main)', letterSpacing: '0.05em' }}>COSMIC NOVA</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Authentication Protocol</p>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ position: 'relative' }}>
            <input
              type="email"
              name="email"
              placeholder="PILOT EMAIL"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ 
                borderRadius: '0px', 
                padding: '1rem 1.2rem', 
                backgroundColor: 'rgba(28, 25, 23, 0.8)', 
                border: '1px solid var(--border)', 
                color: 'var(--text-main)',
                fontSize: '0.8rem',
                letterSpacing: '0.05em'
              }}
            />
          </div>
          <div style={{ position: 'relative' }}>
            <input
              type="password"
              name="password"
              placeholder="SECURITY KEY"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ 
                borderRadius: '0px', 
                padding: '1rem 1.2rem', 
                backgroundColor: 'rgba(28, 25, 23, 0.8)', 
                border: '1px solid var(--border)', 
                color: 'var(--text-main)',
                fontSize: '0.8rem',
                letterSpacing: '0.05em'
              }}
            />
          </div>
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
            Initiate Link
          </button>
        </form>
        <p style={{ marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
          UNREGISTERED? <a href="/register" style={{ fontWeight: '800', color: 'var(--primary)', textDecoration: 'underline' }}>ENLIST HERE</a>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
