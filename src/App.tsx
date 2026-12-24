import { useState, useEffect, useCallback } from 'react';

// Image URLs from generated assets
const GARDEN_BG = 'https://image.qwenlm.ai/generated-images/2c7d75af-0c91-488c-a9ab-1c72b32587c5/_result.png';

const LILY_IMAGES = [
  'https://image.qwenlm.ai/generated-images/f04584b3-c9dd-4f38-b082-57ff5dc3f71a/_result.png',
  'https://image.qwenlm.ai/generated-images/ae67e7cd-4f20-4703-87d2-ad427e7060e9/_result.png',
  'https://image.qwenlm.ai/generated-images/068b6607-3878-4afc-b8b9-49b6e4dad1b3/_result.png',
  'https://image.qwenlm.ai/generated-images/eeaeacdc-c0f2-440a-9d13-25cd672a98a3/_result.png',
  'https://image.qwenlm.ai/generated-images/bad9a239-5d0f-4a66-806a-e6abee2e11f0/_result.png',
  'https://image.qwenlm.ai/generated-images/6d5bd614-bee0-4a4f-aa77-136e4b378161/_result.png',
];

const MESSAGES = [
  "You make ordinary days feel extraordinary.",
  "If I could give you one thing, it would be the ability to see yourself through my eyes.",
  "Like these flowers, my appreciation for you continues to bloom.",
  "Some people make the world a little more beautiful just by being in it.",
  "This bouquet is a little reminder that you are appreciated.",
  "No matter how many flowers bloom, you will always be special.",
];

// Lily positions - scattered naturally across the garden
// Using percentage-based positioning for responsiveness
const LILY_POSITIONS = [
  { top: '15%', left: '12%', size: 'clamp(120px, 18vw, 200px)', rotation: -8 },
  { top: '25%', left: '55%', size: 'clamp(130px, 19vw, 210px)', rotation: 5 },
  { top: '45%', left: '25%', size: 'clamp(140px, 20vw, 220px)', rotation: -3 },
  { top: '40%', left: '72%', size: 'clamp(125px, 17vw, 195px)', rotation: 12 },
  { top: '62%', left: '48%', size: 'clamp(135px, 19vw, 215px)', rotation: -6 },
  { top: '68%', left: '8%', size: 'clamp(115px, 16vw, 185px)', rotation: 8 },
];

// Mobile positions - more spread out, smaller
const LILY_POSITIONS_MOBILE = [
  { top: '8%', left: '5%', size: 'clamp(90px, 28vw, 140px)', rotation: -5 },
  { top: '8%', left: '58%', size: 'clamp(95px, 29vw, 145px)', rotation: 7 },
  { top: '30%', left: '30%', size: 'clamp(100px, 30vw, 150px)', rotation: -3 },
  { top: '32%', left: '68%', size: 'clamp(88px, 27vw, 135px)', rotation: 10 },
  { top: '55%', left: '8%', size: 'clamp(92px, 28vw, 142px)', rotation: -8 },
  { top: '56%', left: '55%', size: 'clamp(96px, 29vw, 148px)', rotation: 4 },
];

function GoldenParticles() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 8 + 8,
    delay: Math.random() * 10,
    opacity: Math.random() * 0.5 + 0.3,
  }));

  return (
    <div className="particles-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}

function MusicPlayer({ isPlaying, onToggle }: { isPlaying: boolean; onToggle: () => void }) {
  const [showEmbed, setShowEmbed] = useState(false);

  return (
    <>
      {/* Hidden YouTube audio for background music */}
      <div style={{ position: 'fixed', top: '-9999px', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
        {isPlaying && (
          <iframe
            src={`https://www.youtube.com/embed/uo33QyBaZ4w?autoplay=1&loop=1&playlist=uo33QyBaZ4w&controls=0&showinfo=0`}
            allow="autoplay; encrypted-media"
            title="Background Music"
            style={{ width: '1px', height: '1px' }}
          />
        )}
      </div>

      <div className="music-player">
        <button className="music-btn" onClick={onToggle} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? '❚❚' : '▶'}
        </button>
        <div className="music-info">
          <span className="music-title">Always</span>
          <span className="music-artist">Daniel Caesar</span>
        </div>
        <div className={`music-indicator ${!isPlaying ? 'music-paused' : ''}`}>
          <div className="music-bar"></div>
          <div className="music-bar"></div>
          <div className="music-bar"></div>
          <div className="music-bar"></div>
        </div>
        <button 
          className="music-btn" 
          onClick={() => setShowEmbed(!showEmbed)} 
          aria-label="Show Spotify"
          style={{ fontSize: '0.7rem' }}
        >
          ♪
        </button>
      </div>
      
      {showEmbed && (
        <div className="spotify-embed">
          <iframe
            src="https://open.spotify.com/embed/track/4Ztp9eb3fRwBn1m2lNHQ1k?utm_source=generator&theme=0"
            width="300"
            height="80"
            frameBorder={0}
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            style={{ borderRadius: '12px' }}
          ></iframe>
        </div>
      )}
    </>
  );
}

function MessagePopup({ 
  messageIndex, 
  onClose 
}: { 
  messageIndex: number; 
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="message-overlay" onClick={onClose}>
      <div className="message-popup" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        <p className="message-text">"{MESSAGES[messageIndex]}"</p>
        <span className="message-number">Lily {messageIndex + 1} of 6</span>
      </div>
    </div>
  );
}

function Lily({ 
  index, 
  position, 
  onClick,
  isRevealed
}: { 
  index: number; 
  position: typeof LILY_POSITIONS[0]; 
  onClick: () => void;
  isRevealed: boolean;
}) {
  const swayClass = `lily-sway-${index + 1}`;

  return (
    <div
      className="lily-container"
      style={{
        top: position.top,
        left: position.left,
        width: position.size,
        height: position.size,
        transform: `rotate(${position.rotation}deg)`,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      role="button"
      tabIndex={0}
      aria-label={`Lily ${index + 1} - Click to reveal message`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className={`lily-sway-wrapper ${swayClass}`}>
        <div className="lily-glow" />
        <img
          src={LILY_IMAGES[index]}
          alt={`Golden lily ${index + 1}`}
          className="lily-image"
          style={{
            filter: isRevealed 
              ? 'drop-shadow(0 0 15px rgba(212, 165, 116, 0.4)) brightness(1.05)' 
              : 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))',
          }}
          loading="eager"
        />
        <span className="lily-hint">tap to discover ♡</span>
      </div>
    </div>
  );
}

function IntroParticles() {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 8,
    size: Math.random() * 3 + 2,
  }));

  return (
    <div className="intro-particles">
      {particles.map((p) => (
        <div
          key={p.id}
          className="intro-particle"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function IntroScreen({ onOpen }: { onOpen: () => void }) {
  const [fading, setFading] = useState(false);

  const handleOpen = () => {
    setFading(true);
    setTimeout(onOpen, 1500);
  };

  return (
    <div className={`intro-screen ${fading ? 'fade-out' : ''}`}>
      <IntroParticles />
      <p className="intro-text">A little bouquet, just for you.</p>
      <p className="intro-subtitle">Six lilies, six secrets waiting to bloom...</p>
      <button className="open-btn" onClick={handleOpen}>
        Open Your Gift ♡
      </button>
    </div>
  );
}

function GardenScene({ 
  visible,
  revealedLilies,
  onLilyClick 
}: { 
  visible: boolean;
  revealedLilies: Set<number>;
  onLilyClick: (index: number) => void;
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const positions = isMobile ? LILY_POSITIONS_MOBILE : LILY_POSITIONS;

  return (
    <div className={`garden-scene ${visible ? 'visible' : ''}`}>
      <div 
        className="garden-bg" 
        style={{ backgroundImage: `url(${GARDEN_BG})` }}
      />
      <div className="garden-overlay" />
      <div className="ambient-light ambient-light-1" />
      <div className="ambient-light ambient-light-2" />
      <div className="ambient-light ambient-light-3" />
      <div className="vignette" />
      <div className="film-grain" />
      <GoldenParticles />
      
      {positions.map((pos, i) => (
        <Lily
          key={i}
          index={i}
          position={pos}
          onClick={() => onLilyClick(i)}
          isRevealed={revealedLilies.has(i)}
        />
      ))}
    </div>
  );
}

function DiscoveryCounter({ revealed, total }: { revealed: number; total: number }) {
  if (revealed === 0) return null;
  
  const allRevealed = revealed === total;
  
  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 'clamp(0.85rem, 2vw, 1.1rem)',
      color: 'rgba(240, 212, 168, 0.7)',
      background: 'rgba(26, 15, 5, 0.6)',
      border: '1px solid rgba(212, 165, 116, 0.2)',
      borderRadius: '30px',
      padding: '8px 24px',
      backdropFilter: 'blur(10px)',
      zIndex: 30,
      animation: 'fadeIn 0.5s ease forwards',
      letterSpacing: '0.05em',
    }}>
      {allRevealed ? (
        <span>✿ All secrets revealed ✿</span>
      ) : (
        <span>{revealed} of {total} lilies discovered</span>
      )}
    </div>
  );
}

export default function App() {
  const [showGarden, setShowGarden] = useState(false);
  const [gardenVisible, setGardenVisible] = useState(false);
  const [activeMessage, setActiveMessage] = useState<number | null>(null);
  const [revealedLilies, setRevealedLilies] = useState<Set<number>>(new Set());
  const [isPlaying, setIsPlaying] = useState(false);

  const handleOpen = useCallback(() => {
    setShowGarden(true);
    setTimeout(() => setGardenVisible(true), 100);
    setIsPlaying(true);
  }, []);

  const handleLilyClick = useCallback((index: number) => {
    setActiveMessage(index);
    setRevealedLilies(prev => new Set([...prev, index]));
  }, []);

  const handleCloseMessage = useCallback(() => {
    setActiveMessage(null);
  }, []);

  const handleToggleMusic = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {!showGarden && <IntroScreen onOpen={handleOpen} />}
      
      <GardenScene
        visible={gardenVisible}
        revealedLilies={revealedLilies}
        onLilyClick={handleLilyClick}
      />

      {showGarden && (
        <>
          <MusicPlayer isPlaying={isPlaying} onToggle={handleToggleMusic} />
          <DiscoveryCounter revealed={revealedLilies.size} total={6} />
        </>
      )}

      {activeMessage !== null && (
        <MessagePopup 
          messageIndex={activeMessage} 
          onClose={handleCloseMessage} 
        />
      )}
    </div>
  );
}
