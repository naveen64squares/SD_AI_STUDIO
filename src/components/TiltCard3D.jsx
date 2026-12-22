import { useRef, useState } from 'react';

/**
 * Lightweight 3D tilt hover card with cursor-tracked spotlight sheen
 * and smooth perspective depth. Automatically stays flat on touch devices
 * and respects prefers-reduced-motion.
 */
export default function TiltCard3D({
  children,
  className = '',
  maxTilt = 7,
  glowColor = 'rgba(99, 102, 241, 0.22)',
  scale = 1.015,
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const node = cardRef.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
      transition: 'transform 120ms ease-out',
    });
    setSpotlight({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handlePointerLeave = () => {
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={style}
      className={`relative will-change-transform ${className}`}
    >
      {/* Specular cursor-tracked radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, ${glowColor}, transparent 68%)`,
        }}
      />
      {children}
    </div>
  );
}
