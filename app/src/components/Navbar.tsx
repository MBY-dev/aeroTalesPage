import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
      }}
    >
      <div style={{
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 32px',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1, minWidth: '140px' }}>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '20px',
            fontWeight: 700,
            color: '#203748',
            letterSpacing: '0.04em',
          }}>
            <span style={{ fontSize: '22px' }}>A</span>
            <span style={{ color: '#D4AF37', fontSize: '16px' }}>ERO</span>
            {' '}
            <span style={{ fontSize: '22px' }}>T</span>
            <span style={{ color: '#D4AF37', fontSize: '16px' }}>ALES</span>
          </span>
          <span style={{
            fontSize: '6px',
            letterSpacing: '0.25em',
            color: '#A0AEC0',
            textTransform: 'uppercase' as const,
          }}>
            Online The World
          </span>
        </div>

        {/* Center Nav */}
        <div
          className="nav-center"
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
          }}
        >
          {['Wiki', 'Rank', 'News'].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                color: '#203748',
                fontWeight: 500,
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#D4AF37')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#203748')}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '140px', justifyContent: 'flex-end' }}>
          <a href="#" style={{ color: '#203748', fontWeight: 500, fontSize: '13px', textDecoration: 'none' }}>
            Login
          </a>
          <a href="#" style={{
            color: '#203748',
            fontWeight: 500,
            fontSize: '13px',
            textDecoration: 'none',
            padding: '5px 16px',
            border: '1px solid rgba(212,175,55,0.35)',
            borderRadius: '18px',
          }}>
            Register
          </a>
          <button style={{
            position: 'relative',
            padding: '7px 22px',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, #D4AF37 0%, #F59E0B 50%, #B4941F 100%)',
            color: '#FFFFFF',
            fontWeight: 700,
            fontSize: '13px',
            border: '2px solid #FFFFFF',
            cursor: 'pointer',
            boxShadow: '0 0 15px rgba(212, 175, 55, 0.4)',
            textShadow: '0 1px 2px rgba(0,0,0,0.3)',
            overflow: 'hidden',
            transition: 'box-shadow 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 0 20px #D4AF37, inset 0 0 10px rgba(255,255,255,0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.4)';
          }}
          >
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, transparent 100%)',
              borderRadius: '16px 16px 0 0',
            }} />
            <span style={{ position: 'relative' }}>Play</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
