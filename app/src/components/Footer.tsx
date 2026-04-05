const Footer = () => {
  return (
    <footer style={{
      padding: '40px 24px',
      background: '#FFFFFF',
      borderTop: '2px solid #D4AF37',
    }}>
      <div style={{
        maxWidth: '1060px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
      }}>
        {/* Social Icons - altın rengi */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Facebook */}
          <a href="#" style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: '#D4AF37',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'opacity 0.3s',
            textDecoration: 'none',
          }}>
            <svg style={{ width: '20px', height: '20px', color: 'white' }} fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
          </a>
          {/* Instagram */}
          <a href="#" style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: '#D4AF37',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            textDecoration: 'none',
          }}>
            <svg style={{ width: '20px', height: '20px', color: 'white' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          {/* YouTube */}
          <a href="#" style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: '#D4AF37',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            textDecoration: 'none',
          }}>
            <svg style={{ width: '20px', height: '20px', color: 'white' }} fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 4-8 4z" />
            </svg>
          </a>
        </div>

        <p style={{ fontSize: '13px', color: '#6B7280' }}>
          &copy; 2026 Avisgo Games. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
