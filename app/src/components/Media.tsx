import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from './SectionTitle';

const PlayIcon = ({ size = 44 }: { size?: number }) => (
  <div style={{
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }}>
    <div style={{
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.9)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 0 25px rgba(212, 175, 55, 0.6)',
    }}>
      <svg style={{ width: `${size * 0.38}px`, height: `${size * 0.38}px`, color: '#D4AF37', marginLeft: '2px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z" />
      </svg>
    </div>
  </div>
);

interface VideoCardProps {
  thumbnail: string;
  videoSrc: string;
  isLarge?: boolean;
  playable?: boolean;
}

const VideoCard = ({ thumbnail, videoSrc, isLarge, playable = false }: VideoCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      onClick={() => { if (playable) setIsPlaying(true); }}
      style={{
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        cursor: playable ? 'pointer' : 'default',
        aspectRatio: '16 / 9',
        border: '3px solid rgba(255, 255, 255, 0.9)',
      }}
    >
      {!isPlaying ? (
        <>
          <img
            src={thumbnail}
            alt="Video thumbnail"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {playable && <PlayIcon size={isLarge ? 60 : 44} />}
        </>
      ) : (
        <video
          src={videoSrc}
          autoPlay
          controls
          preload="none"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}
    </div>
  );
};

const allVideos = [
  { thumbnail: '/assets/characters/archer_full.png', videoSrc: '/assets/videos/okcu.mp4' },
  { thumbnail: '/assets/header.png', videoSrc: '/assets/videos/bulut.mp4' },
  { thumbnail: '/assets/characters/mage_full.png', videoSrc: '/assets/videos/buyucu.mp4' },
];

const Media = () => {
  const [centerIndex, setCenterIndex] = useState(1);

  const getIdx = (offset: number) => {
    return (centerIndex + offset + allVideos.length) % allVideos.length;
  };

  const goLeft = () => setCenterIndex((prev) => (prev - 1 + allVideos.length) % allVideos.length);
  const goRight = () => setCenterIndex((prev) => (prev + 1) % allVideos.length);

  const leftVideo = allVideos[getIdx(-1)];
  const centerVideo = allVideos[centerIndex];
  const rightVideo = allVideos[getIdx(1)];

  return (
    <section style={{ padding: '100px 0 80px' }}>
      <SectionTitle title="Media" />
      <div
        className="media-container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          marginTop: '50px',
        }}
      >
        {/* Left Arrow */}
        <button
          onClick={goLeft}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            border: '1px solid rgba(212,175,55,0.3)',
            color: '#203748',
            flexShrink: 0,
            transition: 'all 0.3s',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#D4AF37';
            e.currentTarget.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.8)';
            e.currentTarget.style.color = '#203748';
          }}
        >
          <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Side video left - not playable */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`left-${getIdx(-1)}`}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0.5 }}
            transition={{ duration: 0.35 }}
            style={{ width: '200px', flexShrink: 0 }}
          >
            <VideoCard thumbnail={leftVideo.thumbnail} videoSrc={leftVideo.videoSrc} />
          </motion.div>
        </AnimatePresence>

        {/* Main video center - only this is playable */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`center-${centerIndex}`}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.5 }}
            transition={{ duration: 0.35 }}
            style={{ width: '380px', flexShrink: 0 }}
          >
            <VideoCard thumbnail={centerVideo.thumbnail} videoSrc={centerVideo.videoSrc} isLarge playable />
          </motion.div>
        </AnimatePresence>

        {/* Side video right - not playable */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`right-${getIdx(1)}`}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0.5 }}
            transition={{ duration: 0.35 }}
            style={{ width: '200px', flexShrink: 0 }}
          >
            <VideoCard thumbnail={rightVideo.thumbnail} videoSrc={rightVideo.videoSrc} />
          </motion.div>
        </AnimatePresence>

        {/* Right Arrow */}
        <button
          onClick={goRight}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            border: '1px solid rgba(212,175,55,0.3)',
            color: '#203748',
            flexShrink: 0,
            transition: 'all 0.3s',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#D4AF37';
            e.currentTarget.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.8)';
            e.currentTarget.style.color = '#203748';
          }}
        >
          <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Media;
