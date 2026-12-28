import { useEffect, useRef, useState } from 'react';
import { slides } from './data.js';

export default function Slides() {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const go = (i) => track.current.scrollTo?.({ left: i * track.current.clientWidth, behavior: 'smooth' });

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go((active + 1) % slides.length), 4000);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <div className="slider">
      <div className="track" ref={track}
        onScroll={(e) => setActive(Math.round(e.target.scrollLeft / e.target.clientWidth) || 0)}>
        {slides.map(([src, title]) => (
          <div className="banner" key={src}>
            <img src={src} alt="" />
            <div><h2>{title}</h2><a className="pill" href="#menu">See the menu</a></div>
          </div>
        ))}
      </div>
      <div className="dots">
        {slides.map(([src], i) => (
          <button key={src} aria-label={`Slide ${i + 1}`} aria-current={i === active} onClick={() => go(i)} />
        ))}
      </div>
    </div>
  );
}
