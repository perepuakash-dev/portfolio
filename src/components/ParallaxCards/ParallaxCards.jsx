import React, { useState, useRef } from 'react';
import './ParallaxCards.css';

const DEFAULT_CARDS = [
  {
    id: 1,
    src: '/gallery/WhatsApp Image 2026-08-24 at 9.16.40 AM.jpeg',
    category: 'Rider Series',
    title: 'MT-15 Power Stance',
    description: 'Dynamic outdoor portrait featuring Yamaha MT-15 in warm natural daylight.'
  },
  {
    id: 2,
    src: '/gallery/WhatsApp Image 2026-08-24 at 9.16.43 AM.jpeg',
    category: 'Vintage Rustic',
    title: 'Agricultural Heritage',
    description: 'Rustic composition set in vintage machinery shelter with warm earth tones.'
  },
  {
    id: 3,
    src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.03 AM.jpeg',
    category: 'Cinematic Night',
    title: 'Nocturnal City Bridge',
    description: 'Moody atmospheric portrait under streetlights along an urban overpass.'
  },
  {
    id: 4,
    src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.05 AM.jpeg',
    category: 'Urban Fashion',
    title: 'Teal Shutter Texture',
    description: 'High-contrast casual portrait with vibrant teal metal background.'
  },
  {
    id: 5,
    src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.13 AM.jpeg',
    category: 'Nature & Light',
    title: 'Coconut Grove Sunray',
    description: 'Serene outdoor shoot capturing soft natural shadows under palm trees.'
  },
  {
    id: 6,
    src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.17 AM.jpeg',
    category: 'Cultural Portrait',
    title: 'Traditional Ethnic Elegance',
    description: 'Clean traditional attire portrait emphasizing subtle lighting and detail.'
  }
];

function SingleParallaxCard({ card, onSelect }) {
  const cardRef = useRef(null);
  const [styleState, setStyleState] = useState({
    rotateX: 0,
    rotateY: 0,
    bgTranslateX: 0,
    bgTranslateY: 0,
    contentTranslateX: 0,
    contentTranslateY: 0,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to card center (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // 3D Rotation angles
    const rotateX = -mouseY * 20; // Max 10 deg tilt
    const rotateY = mouseX * 20;

    // Parallax depth translations
    const bgTranslateX = -mouseX * 18;
    const bgTranslateY = -mouseY * 18;

    const contentTranslateX = mouseX * 12;
    const contentTranslateY = mouseY * 12;

    setStyleState({
      rotateX,
      rotateY,
      bgTranslateX,
      bgTranslateY,
      contentTranslateX,
      contentTranslateY
    });
  };

  const handleMouseLeave = () => {
    setStyleState({
      rotateX: 0,
      rotateY: 0,
      bgTranslateX: 0,
      bgTranslateY: 0,
      contentTranslateX: 0,
      contentTranslateY: 0
    });
  };

  return (
    <div
      ref={cardRef}
      className="parallax-card-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(card)}
      style={{
        transform: `rotateX(${styleState.rotateX}deg) rotateY(${styleState.rotateY}deg)`
      }}
    >
      {/* Background Parallax Layer */}
      <div
        className="parallax-layer-bg"
        style={{
          transform: `translate3d(${styleState.bgTranslateX}px, ${styleState.bgTranslateY}px, -20px) scale(1.15)`
        }}
      >
        <img src={card.src} alt={card.title} className="parallax-card-img" loading="lazy" />
      </div>

      {/* Gradient Overlay Layer */}
      <div className="parallax-layer-overlay" />

      {/* Foreground Content Parallax Layer */}
      <div
        className="parallax-layer-content"
        style={{
          transform: `translate3d(${styleState.contentTranslateX}px, ${styleState.contentTranslateY}px, 40px)`
        }}
      >
        <span className="parallax-card-badge">{card.category}</span>

        <div className="parallax-card-info">
          <h3 className="parallax-card-title">{card.title}</h3>
          <p className="parallax-card-desc">{card.description}</p>
          <span className="parallax-card-btn">
            View Photo <i className="bx bx-expand-alt" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ParallaxCards({
  cards = DEFAULT_CARDS,
  className = ''
}) {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <div className={`parallax-cards-section ${className}`}>
      <div className="parallax-cards-header">
        <div className="badge-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '12px', padding: '5px 16px', borderRadius: '30px', background: 'rgba(14, 239, 255, 0.1)', border: '1px solid rgba(14, 239, 255, 0.3)', color: '#0ef', fontSize: '0.85rem', fontWeight: 600 }}>
          <i className="bx bx-layer" /> Interactive 3D Depth
        </div>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#fff', margin: '0 0 10px 0' }}>
          Featured <span style={{ color: '#0ef' }}>Parallax Cards</span>
        </h2>
        <p style={{ color: '#94a3b8', fontSize: '1rem', maxWidth: '580px', margin: '0 auto' }}>
          Move your cursor over each card to experience real-time 3D depth and perspective layers.
        </p>
      </div>

      <div className="parallax-cards-grid">
        {cards.map((card) => (
          <SingleParallaxCard key={card.id} card={card} onSelect={setActiveCard} />
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeCard && (
        <div className="parallax-lightbox-overlay" onClick={() => setActiveCard(null)}>
          <button className="parallax-lightbox-close" onClick={() => setActiveCard(null)}>
            &times;
          </button>
          <div className="parallax-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={activeCard.src} alt={activeCard.title} className="parallax-lightbox-img" />
            <div className="parallax-lightbox-caption">
              <h3>{activeCard.title}</h3>
              <p>{activeCard.category} • Nagavenkata Akash</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
