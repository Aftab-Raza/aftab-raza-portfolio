'use client';

import { useEffect, useRef } from 'react';

// Project the signal with the same trefoil curve and camera as the hero render.
function positionSignal(dot, t) {
  const x = Math.sin(t) + 2 * Math.sin(2*t);
  const y = Math.cos(t) - 2 * Math.cos(2*t);
  const depth = -Math.sin(3*t);
  dot.setAttribute('cx', 480 + 124*(x*Math.cos(.26) + y*Math.sin(.26)));
  dot.setAttribute('cy', 446 - 124*(y*Math.cos(.26) - x*Math.sin(.26)));
  dot.style.opacity = Math.max(0, Math.min(1, (depth + .7)*5));
}

export default function Trefoil() {
  const figure = useRef(null);
  const dot = useRef(null);
  const animation = useRef(0);

  function play() {
    if (animation.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now-start)/3000);
      positionSignal(dot.current, progress*2*Math.PI);
      animation.current = progress < 1 ? requestAnimationFrame(tick) : 0;
    }
    animation.current = requestAnimationFrame(tick);
  }

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function stop() {
      cancelAnimationFrame(animation.current);
      animation.current = 0;
      if (dot.current) positionSignal(dot.current, 0);
    }
    motion.addEventListener('change', stop);
    const intro = document.querySelector('.binary-intro');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { play(); observer.disconnect(); }
    }, {threshold:.3});
    function watchMobile() {
      if (matchMedia('(hover:none)').matches && figure.current) observer.observe(figure.current);
    }
    if (intro && getComputedStyle(intro).visibility === 'visible' && getComputedStyle(intro).display !== 'none')
      intro.addEventListener('animationend', watchMobile, {once:true});
    else watchMobile();
    return () => { observer.disconnect(); intro?.removeEventListener('animationend',watchMobile); motion.removeEventListener('change',stop); stop(); };
  }, []);
  function track(event) {
    if (event.pointerType !== 'mouse' || !matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return;
    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    frame.style.setProperty('--tilt-x', ((0.5 - (event.clientY - bounds.top) / bounds.height) * 8) + 'deg');
    frame.style.setProperty('--tilt-y', (((event.clientX - bounds.left) / bounds.width - 0.5) * 10) + 'deg');
  }
  function reset(event) {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
  }
  return <figure ref={figure} className="trefoil" onPointerEnter={e => { if (e.pointerType === "mouse") play(); }} onPointerMove={track} onPointerLeave={reset} onPointerCancel={reset}><div className="knot-surface"><img src="/silver-knot.webp" fetchPriority="high" width="960" height="960" alt="Silver trefoil knot with electric-blue reflections"/><svg className="knot-signal" viewBox="0 0 960 960" aria-hidden="true"><circle ref={dot} cx="448.12" cy="565.83" r="4"/></svg></div></figure>;
}

