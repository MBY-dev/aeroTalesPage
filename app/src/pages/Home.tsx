import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Notices from '../components/Notices';
import Features from '../components/Features';
import Media from '../components/Media';
import Footer from '../components/Footer';
import SectionDivider from '../components/SectionDivider';
import EnterTheWorldButton from '../components/EnterTheWorldButton';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh', overflowX: 'hidden' }}>
      <Navbar />

      {/* Hero */}
      <div style={{ background: 'linear-gradient(180deg, #D7F1F8 0%, #FFFFFF 100%)' }}>
        <Hero />
      </div>

      {/* Notices */}
      <div style={{ position: 'relative', background: 'linear-gradient(180deg, #E0F2FE 0%, #F0F9FF 100%)' }}>
        {/* ENTER THE WORLD - half on hero, half on notices */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            position: 'absolute',
            top: '-31px',
            left: 0,
            right: 0,
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div className="hero-deco-line" style={{
            width: '180px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
            marginRight: '16px',
          }} />
          {/* Outer glow wrapper - both scale on hover */}
          <div
            style={{
              borderRadius: '50px',
              border: '2px solid rgba(212, 175, 55, 0.5)',
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              boxShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
              padding: '4px',
              transition: 'transform 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <EnterTheWorldButton />
          </div>
          <div className="hero-deco-line" style={{
            width: '180px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
            marginLeft: '16px',
          }} />
        </motion.div>

        <div style={{ maxWidth: '1060px', margin: '0 auto', padding: '60px 40px 40px' }}>
          <Notices />
          <SectionDivider />
        </div>
      </div>

      {/* Game Features + Media: seamless */}
      <div style={{ background: 'linear-gradient(180deg, #FDF2F8 0%, #FEFCE8 50%, #F0F9FF 75%, #FDF2F8 100%)' }}>
        <div style={{ maxWidth: '1060px', margin: '0 auto', padding: '0 40px' }}>
          <Features />
          <SectionDivider />
          <Media />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
