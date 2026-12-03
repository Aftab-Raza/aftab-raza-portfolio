'use client';

import { useEffect, useRef } from 'react';
import './pointer.css';

export default function PointerEffects() {
  const layer = useRef(null);
  useEffect(() => {
    const touch = matchMedia('(hover:none)');
    const sections = document.querySelectorAll('main > section:not(.hero), main > footer');
    let observer;
    function sync() {
      observer?.disconnect();
      sections.forEach(section => section.removeAttribute('data-in-view'));
      if (!touch.matches) return;
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) entry.target.toggleAttribute('data-in-view',entry.isIntersecting);
      }, {rootMargin: `-${Math.floor(innerHeight * .49)}px 0px`});
      sections.forEach(section => observer.observe(section));
    }
    sync();
    touch.addEventListener('change',sync); window.addEventListener('resize',sync);
    return () => { observer?.disconnect(); touch.removeEventListener('change',sync); window.removeEventListener('resize',sync); };
  }, []);
  useEffect(() => {
    const media = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    const trail = layer.current;
    const hero = document.querySelector('.hero');
    let active, frame, point;
    const selector = '.button,.nav-contact,.skill-heading button,.skill-panel li,.music-panel a';
    function clearTarget() {
      if (!active) return;
      active.style.removeProperty('--mx');
      active.style.removeProperty('--my');
      active = null;
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      trail.removeAttribute('data-visible');
      hero?.style.removeProperty('--px');
      hero?.style.removeProperty('--py');
      clearTarget();
    }
    function draw() {
      frame = 0;
      const { clientX:x, clientY:y, target } = point;
      const next = target.closest(selector);
      if (next !== active) { clearTarget(); active = next; }
      if (active) {
        const rect = active.getBoundingClientRect();
        active.style.setProperty('--mx', Math.max(-1,Math.min(1,2*(x-rect.left)/rect.width-1)));
        active.style.setProperty('--my', Math.max(-1,Math.min(1,2*(y-rect.top)/rect.height-1)));
      }
      if (hero && hero.contains(target)) {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty('--px', (x-rect.left)/rect.width-.5);
        hero.style.setProperty('--py', (y-rect.top)/rect.height-.5);
      } else {
        hero?.style.removeProperty('--px'); hero?.style.removeProperty('--py');
      }
      if (!trail.hasAttribute('data-visible')) {
        for (const dot of trail.children) dot.style.transition = 'none';
      }
      trail.style.setProperty('--x', x+'px');
      trail.style.setProperty('--y', y+'px');
      if (!trail.hasAttribute('data-visible')) {
        trail.getBoundingClientRect();
        for (const dot of trail.children) dot.style.removeProperty('transition');
        trail.dataset.visible = '';
      }
    }
    function move(e) {
      if (!media.matches || e.pointerType !== 'mouse') return reset();
      point = e;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function ripple(e) {
      if (!media.matches || e.pointerType !== 'mouse' || e.button !== 0 || !e.target.closest('a,button,summary')) return;
      const ring = document.createElement('i');
      ring.className = 'pointer-ripple';
      ring.setAttribute('aria-hidden','true');
      ring.style.left = e.clientX+'px'; ring.style.top = e.clientY+'px';
      document.body.append(ring);
      const anim = ring.animate([{transform:'scale(.15)',opacity:.8},{transform:'scale(1)',opacity:0}], {duration:380,easing:'ease-out'});
      anim.finished.finally(()=>ring.remove());
    }
    document.addEventListener('pointermove',move,{passive:true});
    document.addEventListener('pointerdown',ripple,{passive:true});
    document.documentElement.addEventListener('pointerleave',reset);
    window.addEventListener('blur',reset);
    window.addEventListener('scroll',reset,{passive:true});
    media.addEventListener('change',reset);
    return () => {
      reset();
      document.removeEventListener('pointermove',move);
      document.removeEventListener('pointerdown',ripple);
      document.documentElement.removeEventListener('pointerleave',reset);
      window.removeEventListener('blur',reset);
      window.removeEventListener('scroll',reset);
      media.removeEventListener('change',reset);
    };
  }, []);
  return <div className="cursor-trail" ref={layer} aria-hidden="true"><i/><i/><i/></div>;
}
