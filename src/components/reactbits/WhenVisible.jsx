import React, { useEffect, useRef, useState } from 'react';

// Mounts an animated effect only while it is on screen (with some margin),
// and shows a static placeholder otherwise, so timers and animations of
// effects the visitor is not looking at never run.
export default function WhenVisible({ children, fallback = null, className = '', margin = '200px' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return (
    <div ref={ref} className={className}>
      {visible ? children : fallback}
    </div>
  );
}
