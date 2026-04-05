const EnterTheWorldButton = () => {
  return (
    <button className="group relative flex items-center justify-center transition-all duration-300 ease-out active:scale-95 rounded-full border-[3px] border-[#D4AF37] bg-gradient-to-r from-[#FBCFE8] via-[#FDE68A] to-[#CFFAFE] shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)]" style={{ height: '50px', paddingLeft: '28px', paddingRight: '28px', cursor:"pointer" }}>
      {/* Left Diamond */}
      <div className="flex items-center" style={{ marginRight: '12px', flexShrink: 0 }}>
        <svg width="12" height="20" viewBox="0 0 14 24" fill="none">
          <path d="M7 2L12 12L7 22L2 12L7 2Z" fill="#D4AF37" stroke="#FDE68A" strokeWidth="0.5" />
          <circle cx="7" cy="12" r="1.5" fill="#FDE68A" />
        </svg>
      </div>
      {/* Button Content */}
      <div className="flex items-center gap-3">
        <span className="font-serif text-[#2D3748] font-bold tracking-[0.15em] text-sm select-none" style={{ fontFamily: "'Playfair Display', serif" }}>
          ENTER THE WORLD
        </span>
        <svg
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M10 8L14 12L10 16"
            stroke="#D4AF37"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {/* Right Diamond */}
      <div className="flex items-center" style={{ marginLeft: '12px', flexShrink: 0 }}>
        <svg width="12" height="20" viewBox="0 0 14 24" fill="none">
          <path d="M7 2L12 12L7 22L2 12L7 2Z" fill="#D4AF37" stroke="#FDE68A" strokeWidth="0.5" />
          <circle cx="7" cy="12" r="1.5" fill="#FDE68A" />
        </svg>
      </div>
    </button>
  );
};

export default EnterTheWorldButton;
