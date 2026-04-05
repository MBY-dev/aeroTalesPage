const SectionDivider = () => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      margin: '40px 0',
    }}>
      <div style={{
        flex: 1,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--primary-gold), transparent)',
        opacity: 0.5,
      }} />
      <div style={{
        width: '12px',
        height: '12px',
        background: 'var(--primary-gold)',
        transform: 'rotate(45deg)',
        margin: '0 20px',
        boxShadow: '0 0 10px var(--primary-gold)',
      }} />
      <div style={{
        flex: 1,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--primary-gold), transparent)',
        opacity: 0.5,
      }} />
    </div>
  );
};

export default SectionDivider;
