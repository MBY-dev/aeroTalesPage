const Hero = () => {
  return (
    <section style={{ position: 'relative', width: '100%', marginTop: '48px' }}>
      <div style={{ position: 'relative', width: '100%', height: '440px', overflow: 'hidden' }}>
        <img
          src="/assets/header.png"
          alt="Aero Tales"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '120px',
            background: 'linear-gradient(to top, #FFFFFF, transparent)',
          }}
        />
      </div>
    </section>
  );
};

export default Hero;
