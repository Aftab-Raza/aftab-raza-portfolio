'use client';

export default function Trefoil() {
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
  return <figure className="trefoil" onPointerMove={track} onPointerLeave={reset} onPointerCancel={reset}><img src="/silver-knot.webp" fetchPriority="high" width="960" height="960" alt="Silver trefoil knot with electric-blue reflections"/></figure>;
}
