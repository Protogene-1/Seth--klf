import MenuBar from './MenuBar';

const Header = () => {
  return (
    <header style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      width: '100%',
      backgroundColor: 'var(--bg-main)',
    }}>
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: 'var(--bg-main)',
        borderBottom: '1px solid var(--border)'
      }}>
        {/* Crown Logo */}
        <div style={{ 
          textAlign: 'center', 
          paddingTop: '1rem', 
          paddingBottom: '0.25rem',
          fontSize: '2rem',
          filter: 'drop-shadow(0 0 25px rgba(0, 0, 0, 0.8))',
        }}>
          <span className="crown-rotate"></span>
        </div>

        {/* Sleek Floating Navigation */}
        <div style={{ 
          padding: '0.5rem 2rem 1rem 2rem',
          backgroundColor: 'rgba(28, 25, 23, 0.9)',
          backdropFilter: 'blur(10px)',
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            padding: '0.75rem 2.5rem',
            background: 'rgba(41, 37, 34, 0.8)', 
            backdropFilter: 'blur(15px)',
            color: 'var(--text-main)',
            width: '100%',
            maxWidth: '1200px',
            margin: '0 auto',
            borderRadius: '0px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
            border: '1px solid var(--border)',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: 0, left: '10%', width: '80%', height: '1px', background: 'linear-gradient(to right, transparent, #000, transparent)', opacity: 0.5 }}></div>
            
            <div style={{ flex: '0 0 auto' }}>
              <MenuBar />
            </div>
            <h1 style={{ 
              margin: 0, 
              color: 'var(--text-main)', 
              fontSize: '1.25rem', 
              fontWeight: '900',
              textAlign: 'center',
              flex: 1,
              letterSpacing: '0.4em',
              textTransform: 'uppercase'
            }}>COSMIC NOVA</h1>
            <div style={{ flex: '0 0 auto', width: '42px' }}></div>
          </div>
        </div>
      </div>

      {/* Spacer to prevent content from being hidden behind fixed header */}
      <div style={{ height: '180px' }}></div>

      {/* Bento Box Dashboard Grid */}
      <div style={{ 
        padding: '2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridAutoRows: 'minmax(180px, auto)',
        gap: '1.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        {/* Main Stat - Large */}
        <div style={{ 
          gridColumn: 'span 3',
          padding: '4.5rem 3rem', 
          background: 'linear-gradient(135deg, #1c1917 0%, #000000 50%, #1a1a1a 100%)',
          color: 'white',
          borderRadius: '0px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 30px 60px rgba(0, 0, 0, 0.6)',
          textAlign: 'center',
          border: '1px solid var(--border)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'radial-gradient(circle, rgba(0, 0, 0, 0.2) 0%, transparent 70%)' }}></div>
          <span style={{ fontSize: '0.9rem', fontWeight: '800', opacity: 0.5, marginBottom: '1.5rem', letterSpacing: '0.5em' }}>TOTAL DISTANCE</span>
          <div style={{ fontSize: '7rem', fontWeight: '900', lineHeight: 1, color: 'var(--primary)', textShadow: '0 0 40px rgba(0, 0, 0, 0.8)' }}>1.2M</div>
          <p style={{ marginTop: '2.5rem', fontSize: '0.85rem', opacity: 0.6, maxWidth: '500px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Light years navigated across the Andromeda sector</p>
        </div>

        {/* Square Stat 1 */}
        <div style={{ 
          gridColumn: 'span 1',
          padding: '2.5rem', 
          backgroundColor: 'var(--bg-card)', 
          border: '1px solid var(--border)', 
          borderRadius: '0px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 15px 30px rgba(0, 0, 0, 0.3)',
        }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '1.5rem', letterSpacing: '0.2em' }}>STAR LOGS</span>
          <div style={{ fontSize: '4rem', fontWeight: '900', color: 'var(--text-main)' }}>42</div>
          <div style={{ marginTop: '1.5rem', width: '40px', height: '2px', background: 'var(--primary)', boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}></div>
        </div>

        {/* Square Stat 2 */}
        <div style={{ 
          gridColumn: 'span 1',
          padding: '2.5rem', 
          backgroundColor: 'rgba(0, 0, 0, 0.2)', 
          border: '1px solid var(--border)', 
          borderRadius: '0px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 0 25px rgba(0, 0, 0, 0.3)'
        }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '1.5rem', letterSpacing: '0.2em' }}>ACTIVE PROBES</span>
          <div style={{ fontSize: '4rem', fontWeight: '900', color: 'var(--text-main)' }}>89</div>
          <div style={{ marginTop: '1rem', fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '900', letterSpacing: '0.1em' }}>STATUS: ONLINE</div>
        </div>

        {/* Square Stat 3 (Status) */}
        <div style={{ 
          gridColumn: 'span 1',
          padding: '2.5rem', 
          backgroundColor: 'var(--bg-card)', 
          border: '1px solid var(--border)', 
          borderRadius: '0px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.5rem',
          boxShadow: '0 15px 30px rgba(0, 0, 0, 0.3)'
        }}>
          <div 
            className="pulse-glow"
            style={{ 
              width: '24px', 
              height: '24px', 
              backgroundColor: 'var(--primary)', 
              boxShadow: '0 0 20px rgba(0, 0, 0, 0.5)',
              borderRadius: '0px'
            }}
          ></div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: '900', color: 'var(--text-main)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Ship Integrity</div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: '800', marginTop: '0.5rem', letterSpacing: '0.05em' }}>100% NOMINAL</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
