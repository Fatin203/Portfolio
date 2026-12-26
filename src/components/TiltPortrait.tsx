import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';

interface TiltPortraitProps {
  src: string;
  alt: string;
  coordinates: string;
}

/**
 * Structured Operator Profile Card combining portrait + live-style SCM/Analytics telemetry.
 */
export function TiltPortrait({ src, alt, coordinates }: TiltPortraitProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 6;
    const rotateX = (0.5 - y) * 5;
    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`);
  };

  const handleLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div
      ref={cardRef}
      className="operator-card"
      style={{ transform }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="operator-card-header mono">
        <span className="op-header-left">
          <span className="status-dot" />
          OPERATOR PROFILE
        </span>
        <span className="op-id">ID // FI-2027</span>
      </div>

      <div className="operator-photo-frame">
        <img src={src} alt={alt} className="operator-img" />
        <div className="operator-photo-overlay" />
        <div className="operator-photo-badge mono">{coordinates}</div>
      </div>

      <div className="operator-telemetry">
        <div className="tel-row">
          <span className="tel-key mono">DEGREE</span>
          <span className="tel-val">BBA, BRAC University (’27)</span>
        </div>
        <div className="tel-row">
          <span className="tel-key mono">TRACK</span>
          <span className="tel-val">SCM Major · MIS Minor</span>
        </div>
        <div className="tel-row">
          <span className="tel-key mono">STACK</span>
          <span className="tel-val mono accent-cyan">Python · Excel · Plotly · Web</span>
        </div>
        <div className="tel-row">
          <span className="tel-key mono">CREDITS</span>
          <span className="tel-val mono">81 / 130 Completed</span>
        </div>
      </div>
    </div>
  );
}
