import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';

const features = [
  {
    image: '/assets/characters/warrior.png',
    title: 'Start your adventure',
    description: 'Build your hand-drawn hero of game characters and more.',
    bullets: ['Start your adventure', 'Show your adventure'],
  },
  {
    image: '/assets/characters/archer.png',
    title: 'Show your power',
    description: 'Beautiful hand-drawn illustrations, vivid characters, and incredible items.',
    bullets: ['Make new adventures', 'Show your power'],
  },
  {
    image: '/assets/characters/fighter.png',
    title: 'Become a master',
    description: 'Beautiful hand-drawn illustrations with hand-painted character blueprints.',
    bullets: ['Become a master', 'Show the secrets'],
  },
  {
    image: '/assets/characters/mage.png',
    title: 'Solve the secrets',
    description: 'Solve the hand-drawn illustrations, spell-cast secrets in the Arena.',
    bullets: ['Become a master', 'Solve the secrets'],
  },
];

const Features = () => {
  return (
    <section style={{ padding: '80px 0' }}>
      <SectionTitle title="Game Features" />
      <div
        className="features-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '36px',
          marginTop: '50px',
        }}
      >
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
            style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}
          >
            <div
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '20px',
                overflow: 'hidden',
                flexShrink: 0,
                border: '4px solid #FFFFFF',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              }}
            >
              <img
                src={feature.image}
                alt={feature.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '4px' }}>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '20px',
                fontWeight: 700,
                color: '#203748',
                margin: 0,
              }}>
                {feature.title}
              </h3>
              <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: 1.6, margin: 0 }}>
                {feature.description}
              </p>
              <ul style={{ marginTop: '6px', listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {feature.bullets.map((bullet, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#4B5563' }}>
                    <span style={{
                      width: '8px',
                      height: '8px',
                      background: '#D4AF37',
                      transform: 'rotate(45deg)',
                      flexShrink: 0,
                    }} />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
