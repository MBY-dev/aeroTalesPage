import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
}

const SectionTitle = ({ title }: SectionTitleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '20px',
        marginBottom: '50px',
      }}
    >
      <div style={{
        width: '80px',
        height: '1px',
        background: 'linear-gradient(to right, transparent, var(--primary-gold))',
      }} />

      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '2rem',
        fontWeight: 400,
        color: 'var(--text-dark)',
        margin: 0,
        textAlign: 'center',
      }}>
        {title}
      </h2>

      <div style={{
        width: '80px',
        height: '1px',
        background: 'linear-gradient(to left, transparent, var(--primary-gold))',
      }} />
    </motion.div>
  );
};

export default SectionTitle;
