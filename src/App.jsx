import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import Waves from './Waves';
import TiltedTiles from './components/TiltedTiles/TiltedTiles';
import ParallaxCards from './components/ParallaxCards/ParallaxCards';
import ParticleImage from './components/ui/particle-image';

export default function App() {
  const [tiltedTilesNode, setTiltedTilesNode] = useState(null);
  const [parallaxCardsNode, setParallaxCardsNode] = useState(null);
  const [particleHeroNode, setParticleHeroNode] = useState(null);

  useEffect(() => {
    const tiltedNode = document.getElementById('tilted-tiles-root');
    if (tiltedNode) setTiltedTilesNode(tiltedNode);

    const parallaxNode = document.getElementById('parallax-cards-root');
    if (parallaxNode) setParallaxCardsNode(parallaxNode);

    const heroParticleNode = document.getElementById('particle-image-hero-root');
    if (heroParticleNode) setParticleHeroNode(heroParticleNode);
  }, []);

  return (
    <>
      {/* Background Interactive Waves Canvas */}
      <div
        className="portfolio-waves-background"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden'
        }}
      >
        <Waves
          lineColor="rgba(14, 239, 255, 0.25)"
          backgroundColor="transparent"
          waveSpeedX={0.0125}
          waveSpeedY={0.005}
          waveAmpX={35}
          waveAmpY={18}
          friction={0.925}
          tension={0.005}
          maxCursorMove={110}
          xGap={10}
          yGap={32}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none'
          }}
        />
      </div>

      {/* Render Hero Particle Image Portal */}
      {particleHeroNode &&
        ReactDOM.createPortal(
          <ParticleImage
            imageSrc="/profile-photo.jpg"
            alt="Nagavenkata Akash"
            particleGap={3}
            particleSize={2.2}
            mouseRadius={120}
            swirlSpeed={0.08}
            dispersionForce={2.5}
            resembleSpeed={0.06}
            glowColor="#0ef"
          />,
          particleHeroNode
        )}

      {/* Render Parallax Cards Portal */}
      {parallaxCardsNode && ReactDOM.createPortal(<ParallaxCards />, parallaxCardsNode)}

      {/* Render Tilted Tiles Portal */}
      {tiltedTilesNode && ReactDOM.createPortal(<TiltedTiles />, tiltedTilesNode)}
    </>
  );
}
