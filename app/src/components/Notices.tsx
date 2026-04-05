import SectionTitle from './SectionTitle';
import NoticeCard from './NoticeCard';

const notices = [
  {
    image: '/assets/characters/warrior_full.png',
    date: 'Jul 21, 2026',
    title: 'High-quality character Updated',
  },
  {
    image: '/assets/characters/archer_full.png',
    date: 'Sep 04, 2026',
    title: 'Our high-quality Character art',
  },
  {
    image: '/assets/characters/mage_full.png',
    date: 'Nov 15, 2026',
    title: 'High-quality character art textures',
  },
  {
    image: '/assets/header.png',
    date: 'Jul 21, 2026',
    title: 'Aero tales online: the World',
  },
];

const Notices = () => {
  return (
    <section style={{ paddingBottom: '40px' }}>
      <SectionTitle title="Notices" />
      <div
        className="notices-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
        }}
      >
        {notices.map((notice, i) => (
          <NoticeCard
            key={i}
            image={notice.image}
            date={notice.date}
            title={notice.title}
            index={i}
          />
        ))}
      </div>
    </section>
  );
};

export default Notices;
