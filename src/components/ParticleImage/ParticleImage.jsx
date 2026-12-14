import React, { useEffect, useRef, useState } from 'react';
import './ParticleImage.css';

export default function ParticleImage({
  imageSrc = '/profile-photo.jpg',
  alt = 'Particle Image',
  particleGap = 3,
  particleSize = 2.2,
  mouseRadius = 120,
  swirlSpeed = 0.08,
  dispersionForce = 2.5,
  resembleSpeed = 0.06,
  glowColor = '#0ef',
  className = ''
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    let mouse = { x: -9999, y: -9999, active: false };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;

    img.onload = () => {
      initParticles();
      setIsLoaded(true);
      animate();
    };

    function initParticles() {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const width = Math.floor(rect.width) || 350;
      const height = Math.floor(rect.height) || 450;

      canvas.width = width;
      canvas.height = height;

      // Draw image scaled to fit canvas proportionally
      const imgAspect = img.width / img.height;
      const canvasAspect = width / height;
      let drawW, drawH, drawX, drawY;

      if (imgAspect > canvasAspect) {
        drawH = height;
        drawW = height * imgAspect;
        drawX = (width - drawW) / 2;
        drawY = 0;
      } else {
        drawW = width;
        drawH = width / imgAspect;
        drawX = 0;
        drawY = (height - drawH) / 2;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      particles = [];

      const step = Math.max(2, particleGap);

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          const alpha = data[index + 3];

          if (alpha > 40) {
            const r = data[index];
            const g = data[index + 1];
            const b = data[index + 2];

            // Random initial particle offset for entrance animation
            const originX = x;
            const originY = y;
            const startX = originX + (Math.random() - 0.5) * width * 0.5;
            const startY = originY + (Math.random() - 0.5) * height * 0.5;

            particles.push({
              x: startX,
              y: startY,
              originX: originX,
              originY: originY,
              vx: (Math.random() - 0.5) * 2,
              vy: (Math.random() - 0.5) * 2,
              size: particleSize + Math.random() * 0.8,
              color: `rgba(${r}, ${g}, ${b}, ${alpha / 255})`,
              glow: (r + g + b) > 400 ? glowColor : null,
              noise: (Math.random() - 0.5) * 0.5
            });
          }
        }
      }
      ctx.clearRect(0, 0, width, height);
    }

    function animate() {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Calculate distance from cursor
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (mouse.active && dist < mouseRadius) {
          // Swirl and dispersion physics
          const force = (1 - dist / mouseRadius) * dispersionForce;
          const angle = Math.atan2(dy, dx) + Math.PI / 2 + p.noise;

          // Tangential swirl + radial pushing force
          p.vx += Math.cos(angle) * force * swirlSpeed * 15;
          p.vy += Math.sin(angle) * force * swirlSpeed * 15;

          // Push slightly outwards
          p.vx -= (dx / dist) * force * 1.5;
          p.vy -= (dy / dist) * force * 1.5;
        }

        // Magnetic pull back to original image position
        const homeDx = p.originX - p.x;
        const homeDy = p.originY - p.y;

        p.vx += homeDx * resembleSpeed;
        p.vy += homeDy * resembleSpeed;

        // Friction dampening
        p.vx *= 0.85;
        p.vy *= 0.85;

        // Update positions
        p.x += p.vx;
        p.y += p.vy;

        // Render particle
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Optional cyan particle highlight on bright areas
        if (p.glow && Math.random() < 0.005) {
          ctx.fillStyle = glowColor;
          ctx.shadowColor = glowColor;
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.touches[0].clientX - rect.left;
        mouse.y = e.touches[0].clientY - rect.top;
        mouse.active = true;
      }
    };

    const handleResize = () => {
      initParticles();
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('touchstart', handleTouchMove, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
        canvas.removeEventListener('touchstart', handleTouchMove);
        canvas.removeEventListener('touchmove', handleTouchMove);
        canvas.removeEventListener('touchend', handleMouseLeave);
      }
    };
  }, [imageSrc, particleGap, particleSize, mouseRadius, swirlSpeed, dispersionForce, resembleSpeed, glowColor]);

  return (
    <div ref={containerRef} className={`particle-image-container ${className}`}>
      <canvas ref={canvasRef} className="particle-image-canvas" />
      {!isLoaded && (
        <div className="particle-image-loading">
          <div className="particle-spinner" />
        </div>
      )}
    </div>
  );
}
