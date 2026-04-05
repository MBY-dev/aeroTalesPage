import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
  const [videoStarted, setVideoStarted] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [isMuted, setIsMuted] = useState(() => {
    return localStorage.getItem('aero-muted') === 'true';
  });
  const videoRef = useRef<HTMLVideoElement>(null);

  const showOverlay = !videoStarted || videoEnded;

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Listen for first user interaction anywhere on the page
  useEffect(() => {
    const handler = () => {
      setUserInteracted(true);
    };
    document.addEventListener('click', handler, { once: true });
    document.addEventListener('touchstart', handler, { once: true });
    document.addEventListener('keydown', handler, { once: true });
    return () => {
      document.removeEventListener('click', handler);
      document.removeEventListener('touchstart', handler);
      document.removeEventListener('keydown', handler);
    };
  }, []);

  // When both video is ready AND user has interacted, play with sound
  useEffect(() => {
    if (!videoReady || !userInteracted || videoStarted) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    video.play().then(() => {
      setVideoStarted(true);
    }).catch(() => {
      // Shouldn't happen after interaction, but fallback
      video.muted = true;
      video.play().then(() => {
        setVideoStarted(true);
      });
    });
  }, [videoReady, userInteracted, videoStarted, isMuted]);

  const handleCanPlayThrough = () => {
    setVideoReady(true);
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    localStorage.setItem('aero-muted', String(next));
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !videoStarted) return;
    if (video.duration - video.currentTime <= 1 && !videoEnded) {
      setVideoEnded(true);
    }
  };

  const handleEnded = () => {
    setVideoEnded(true);
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play();
    setVideoEnded(false);
  };

  return (
    <>
      <section style={{ position: 'relative', width: '100%', marginTop: '71px', height: '85vh', overflow: 'hidden' }}>
        {/* Poster: header.jpeg - blur + mavi tint */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/assets/header.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          filter: 'blur(8px) saturate(0.7) brightness(1.1)',
          zIndex: 1,
          transform: 'scale(1.05)',
        }} />

        {/* Blue tint on poster */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(224,242,254,0.4) 0%, rgba(240,249,255,0.5) 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }} />

        {/* Video */}
        <video
          ref={videoRef}
          src="/assets/videos/header.mp4"
          muted={isMuted}
          playsInline
          preload="auto"
          onCanPlayThrough={handleCanPlayThrough}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            zIndex: videoStarted ? 3 : 0,
            opacity: (videoStarted && !videoEnded) ? 1 : 0,
            transition: 'opacity 0.8s ease',
          }}
        />

        {/* Mute button */}
        <button
          onClick={toggleMute}
          style={{
            position: 'absolute',
            top: '16px',
            right: videoEnded ? '72px' : '24px',
            zIndex: 10,
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: '1.5px solid rgba(74,112,136,0.5)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#4A7088',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(74,112,136,0.2)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; }}
        >
          {isMuted ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          )}
        </button>

        {/* Replay button */}
        {videoEnded && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={handleReplay}
            style={{
              position: 'absolute',
              top: '16px',
              right: '24px',
              zIndex: 10,
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              border: '1.5px solid rgba(74,112,136,0.5)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#4A7088',
              transition: 'background 0.3s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(74,112,136,0.2)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
            </svg>
          </motion.button>
        )}

        {/* Title + Play trailer */}
        <AnimatePresence>
          {showOverlay && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 5,
                gap: '24px',
              }}
            >
              <div style={{ textAlign: 'center', userSelect: 'none' }}>
                <h1 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(50px, 9vw, 120px)',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  margin: 0,
                  lineHeight: 0.95,
                }}>
                  <span className="hero-title-text">AERO TALES</span>
                </h1>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 'clamp(12px, 2vw, 22px)',
                  fontWeight: 600,
                  letterSpacing: '0.35em',
                  margin: '4px 0 0 0',
                  textTransform: 'uppercase',
                }}>
                  <span className="hero-subtitle-text">ONLINE:</span>
                </p>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(24px, 4.5vw, 56px)',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  margin: '0',
                  lineHeight: 1.1,
                }}>
                  <span className="hero-title-text">THE WORLD</span>
                </h2>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowTrailer(true)}
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.9)',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 25px rgba(74, 112, 136, 0.5)',
                  marginTop: '8px',
                }}
              >
                <svg style={{ width: '24px', height: '24px', color: '#4A7088', marginLeft: '3px' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom gradient fade */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '150px',
          background: 'linear-gradient(to top, #FFFFFF, transparent)',
          zIndex: 6,
        }} />
      </section>

      {/* YouTube Trailer Popup */}
      <AnimatePresence>
        {showTrailer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setShowTrailer(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgb(81, 91, 97, 0.6)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '12px',
                cursor: 'default',
              }}
            >
              <button
                onClick={() => setShowTrailer(false)}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  border: '1.5px solid rgba(74,112,136,0.5)',
                  color: '#4A7088',
                  fontSize: '20px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.3s',
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#f0f0f0'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#FFFFFF'; }}
              >
                ✕
              </button>
              <div style={{
                width: '80vw',
                maxWidth: '960px',
                aspectRatio: '16 / 9',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 0 60px rgba(74, 112, 136, 0.3)',
              }}>
                <iframe
                  src="https://www.youtube.com/embed/PkVg4DMwn4w?autoplay=1&rel=0"
                  title="Aero Tales Trailer"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Hero;
