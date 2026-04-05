import { motion } from 'framer-motion';

interface NoticeCardProps {
  image: string;
  date: string;
  title: string;
  index: number;
}

const NoticeCard = ({ image, date, title, index }: NoticeCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
      style={{
        display: 'flex',
        borderRadius: '16px',
        border: '1px solid #D4AF37',
        background: '#FFFFFF',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
        cursor: 'pointer',
        overflow: 'hidden',
        minHeight: '180px',
        transition: 'transform 0.25s ease-out, box-shadow 0.25s ease-out',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.03) translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 15px 30px -5px rgba(0, 0, 0, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1) translateY(0)';
        e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.05)';
      }}
    >
      {/* Thumbnail - 40% */}
      <div style={{
        width: '40%',
        overflow: 'hidden',
        flexShrink: 0,
      }}>
        <img
          src={image}
          alt={title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Content - 60% */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '8px',
        padding: '16px 20px',
      }}>
        <span style={{ fontSize: '12px', color: '#6B7280', fontWeight: 500 }}>{date}</span>
        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '16px',
          fontWeight: 700,
          color: '#203748',
          lineHeight: 1.4,
          margin: 0,
        }}>
          {title}
        </h3>
        <span style={{
          fontSize: '12px',
          fontWeight: 600,
          color: '#D4AF37',
          letterSpacing: '0.1em',
          textTransform: 'uppercase' as const,
          marginTop: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          Read More
          <span style={{ fontSize: '11px' }}>&gt;&gt;</span>
        </span>
      </div>
    </motion.div>
  );
};

export default NoticeCard;
