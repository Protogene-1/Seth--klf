import React from 'react';

const HorizontalData = () => {
  const dataItems = [
    { id: 1, label: 'Sector X', value: 'Alpha Centauri' },
    { id: 2, label: 'Sector Y', value: 'Betelgeuse' },
    { id: 3, label: 'Sector Z', value: 'Rigel' },
    { id: 4, label: 'Sector W', value: 'Sirius' },
  ];

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'row', 
      gap: '20px', 
      padding: '20px', 
      justifyContent: 'center',
      backgroundColor: 'var(--bg-main)'
    }}>
      {dataItems.map((item) => (
        <div key={item.id} style={{
          border: '1px solid var(--border)',
          padding: '15px',
          borderRadius: 'var(--radius)',
          backgroundColor: 'var(--bg-card)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
          minWidth: '0px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '1rem', color: 'var(--text-main)' }}>{item.label}</h3>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>{item.value}</p>
        </div>
      ))}
    </div>
  );
};

export default HorizontalData;
