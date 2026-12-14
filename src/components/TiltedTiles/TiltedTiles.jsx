import React, { useState, useEffect, useRef } from 'react';
import './TiltedTiles.css';

const DEFAULT_TILES = [
  // Column 1
  [
    { id: 1, src: '/gallery/WhatsApp Image 2026-08-24 at 9.16.40 AM.jpeg', title: 'Rider Spirit - MT-15', category: 'Portrait' },
    { id: 2, src: '/gallery/WhatsApp Image 2026-08-24 at 9.16.43 AM.jpeg', title: 'Vintage Field Pose', category: 'Outdoor' },
    { id: 3, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.03 AM.jpeg', title: 'Urban Mood Night', category: 'Cinematic' },
    { id: 4, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.05 AM.jpeg', title: 'Casual Denim Look', category: 'Fashion' }
  ],
  // Column 2
  [
    { id: 5, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.13 AM.jpeg', title: 'Tree Canopy Light', category: 'Nature' },
    { id: 6, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.14 AM.jpeg', title: 'Golden Hour Glow', category: 'Portrait' },
    { id: 7, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.15 AM.jpeg', title: 'Studio Focus', category: 'Creative' },
    { id: 8, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.16 AM.jpeg', title: 'Cultural Festival', category: 'Event' }
  ],
  // Column 3
  [
    { id: 9, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.17 AM.jpeg', title: 'Traditional Kurta', category: 'Ethnic' },
    { id: 10, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.18 AM.jpeg', title: 'Neon Prism Tone', category: 'Cinematic' },
    { id: 11, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.19 AM.jpeg', title: 'Highway Lights', category: 'Urban' },
    { id: 12, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.20 AM.jpeg', title: 'Natural Bokeh', category: 'Outdoor' }
  ],
  // Column 4
  [
    { id: 13, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.21 AM.jpeg', title: 'Classic Profile', category: 'Portrait' },
    { id: 14, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.22 AM.jpeg', title: 'Shutter Texture', category: 'Creative' },
    { id: 15, src: '/gallery/WhatsApp Image 2026-08-24 at 9.17.23 AM.jpeg', title: 'Twilight Horizon', category: 'Cinematic' },
    { id: 16, src: '/profile-photo.jpg', title: 'Developer Avatar', category: 'Portfolio' }
  ]
];

export default function TiltedTiles({
  columns = DEFAULT_TILES,
  speed = 0.25,
  tiltAngle = 12,
  className = ''
}) {
  const [scrollY, setScrollY] = useState(0);
  const [activePhoto, setActivePhoto] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    let animationFrameId;

    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        // Calculate scroll relative to section
        const relativeScroll = window.innerHeight - rect.top;
        setScrollY(relativeScroll);
      }
    };

    const onScroll = () => {
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={sectionRef} className={`tilted-tiles-section ${className}`}>
      <div className="tilted-tiles-mask-top" />
      <div className="tilted-tiles-mask-bottom" />

      <div className="tilted-tiles-perspective">
        <div className="tilted-tiles-grid">
          {columns.map((colItems, colIndex) => {
            // Alternate drift directions for even vs odd columns
            const direction = colIndex % 2 === 0 ? -1 : 1;
            const translateY = scrollY * speed * direction;

            return (
              <div
                key={colIndex}
                className="tilted-tiles-column"
                style={{
                  transform: `translateY(${translateY}px)`
                }}
              >
                {colItems.map((tile) => (
                  <div
                    key={tile.id}
                    className="tilted-tile-card"
                    onClick={() => setActivePhoto(tile)}
                  >
                    <div className="tilted-tile-img-wrapper">
                      <img
                        src={tile.src}
                        alt={tile.title}
                        className="tilted-tile-img"
                        loading="lazy"
                      />
                      <div className="tilted-tile-overlay">
                        <span className="tilted-tile-category">{tile.category}</span>
                        <h4 className="tilted-tile-title">{tile.title}</h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="tilted-lightbox-overlay" onClick={() => setActivePhoto(null)}>
          <button className="tilted-lightbox-close" onClick={() => setActivePhoto(null)}>
            &times;
          </button>
          <div className="tilted-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              className="tilted-lightbox-img"
            />
            <div className="tilted-lightbox-caption">
              <h3>{activePhoto.title}</h3>
              <p>{activePhoto.category} Photography • Nagavenkata Akash</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
