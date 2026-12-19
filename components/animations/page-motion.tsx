'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

type Motion = { kind: 'eyebrow' | 'heading' | 'copy' | 'hero' | 'media' | 'card'; order: number; direction: number };

/** Editorial choreography for internal pages; content is always visible without JavaScript. */
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/' || !('IntersectionObserver' in window)) return;
    const main = document.querySelector('main');
    if (!main) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 768px)');
    const animations = new Set<Animation>();
    const sections = Array.from(main.querySelectorAll<HTMLElement>(':scope > section'));
    const visible = new Set<HTMLElement>();
    const targets = new Map<HTMLElement, Motion>();
    const accents: HTMLElement[] = [];
    const decorated: HTMLElement[] = [];
    const driftingImages: HTMLImageElement[] = [];

    sections.forEach((section, index) => {
      section.dataset.premiumScene = index === 0 ? 'hero' : index === sections.length - 1 ? 'final' : index % 2 ? 'left' : 'right';
      decorated.push(section);

      const accent = document.createElement('span');
      accent.className = 'premium-chapter';
      accent.setAttribute('aria-hidden', 'true');
      accent.textContent = String(index + 1).padStart(2, '0');
      section.append(accent);
      accents.push(accent);

      const direction = index % 2 ? -1 : 1;
      const heading = section.querySelector<HTMLElement>('h1, h2');
      if (heading) {
        targets.set(heading, { kind: 'heading', order: 0, direction });
        const lead = heading.nextElementSibling;
        if (lead instanceof HTMLElement && lead.tagName === 'P') targets.set(lead, { kind: 'copy', order: 1, direction });
        const eyebrow = heading.previousElementSibling;
        if (eyebrow instanceof HTMLElement && eyebrow.matches('p, span')) targets.set(eyebrow, { kind: 'eyebrow', order: 0, direction });
      }

      if (index === 0) {
        const image = section.querySelector<HTMLImageElement>('img');
        if (image) targets.set(image, { kind: 'hero', order: 0, direction });
      }

      if (index > 0) {
        Array.from(section.querySelectorAll<HTMLElement>('figure, [data-reference-media]'))
          .filter((item) => !item.closest('article'))
          .slice(0, 3)
          .forEach((item, order) => targets.set(item, { kind: 'media', order, direction }));
      }

      Array.from(section.querySelectorAll<HTMLElement>('article, ol > li, ul > li'))
        .filter((item) => !item.closest('header, nav, footer') && !item.parentElement?.closest('article'))
        .slice(0, 8)
        .forEach((item, order) => {
          if (targets.has(item)) return;
          targets.set(item, { kind: 'card', order, direction });
          if (item.tagName === 'ARTICLE') {
            item.dataset.premiumCard = '';
            decorated.push(item);
          }
        });

      if (index > 0) {
        Array.from(section.querySelectorAll<HTMLImageElement>('figure img, [data-reference-media] img'))
          .slice(0, 4)
          .forEach((image) => { image.dataset.premiumImage = ''; driftingImages.push(image); });
      }
    });

    let frame = 0;
    const updateDrift = () => {
      frame = 0;
      if (reduced.matches || !wide.matches || document.visibilityState === 'hidden') return;
      driftingImages.forEach((image) => {
        const section = image.closest<HTMLElement>('section');
        if (!section || !visible.has(section)) return;
        const box = image.getBoundingClientRect();
        const progress = (box.top + box.height / 2 - innerHeight / 2) / innerHeight;
        image.style.setProperty('--premium-drift', `${Math.max(-11, Math.min(11, progress * -17)).toFixed(1)}px`);
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateDrift); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const section = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          visible.add(section);
          section.dataset.premiumEntered = '';
          onScroll();
        } else visible.delete(section);
      });
    }, { rootMargin: '80px 0px' });
    sections.forEach((section) => sectionObserver.observe(section));

    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal.unobserve(entry.target);
        if (reduced.matches || document.visibilityState === 'hidden') return;
        const target = entry.target as HTMLElement;
        const motion = targets.get(target);
        if (!motion) return;

        const frames: Keyframe[] = motion.kind === 'hero'
          ? [{ opacity: .55, transform: 'scale(1.14)' }, { opacity: 1, transform: 'scale(1)' }]
          : motion.kind === 'media'
            ? [{ opacity: .65, clipPath: `inset(0 ${motion.direction > 0 ? 18 : 0}% 0 ${motion.direction < 0 ? 18 : 0}%)`, transform: `translate3d(${motion.direction * 24}px, 0, 0) scale(1.04)` }, { opacity: 1, clipPath: 'inset(0)', transform: 'translate3d(0, 0, 0) scale(1)' }]
            : motion.kind === 'heading'
              ? [{ opacity: .55, clipPath: 'inset(0 0 85% 0)', transform: 'translate3d(0, 30px, 0)' }, { opacity: 1, clipPath: 'inset(0)', transform: 'translate3d(0, 0, 0)' }]
              : motion.kind === 'eyebrow'
                ? [{ opacity: .3, transform: `translate3d(${motion.direction * 18}px, 0, 0)` }, { opacity: 1, transform: 'translate3d(0, 0, 0)' }]
                : [{ opacity: .35, transform: `translate3d(${motion.kind === 'card' ? motion.direction * 10 : 0}px, ${motion.kind === 'card' ? 28 : 17}px, 0)` }, { opacity: 1, transform: 'translate3d(0, 0, 0)' }];

        const animation = target.animate(frames, {
          duration: motion.kind === 'hero' ? 1600 : motion.kind === 'media' ? 1100 : motion.kind === 'heading' ? 1050 : 730,
          delay: motion.kind === 'card' ? Math.min(motion.order * 110, 550) : motion.kind === 'copy' ? 180 : 0,
          easing: 'cubic-bezier(.23, 1, .32, 1)',
        });
        animations.add(animation);
        animation.addEventListener('finish', () => animations.delete(animation), { once: true });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .06 });
    targets.forEach((_, target) => reveal.observe(target));

    const onReduced = () => {
      if (!reduced.matches) return;
      reveal.disconnect();
      animations.forEach((animation) => animation.cancel());
      driftingImages.forEach((image) => image.style.removeProperty('--premium-drift'));
    };
    reduced.addEventListener('change', onReduced);

    return () => {
      reveal.disconnect();
      sectionObserver.disconnect();
      animations.forEach((animation) => animation.cancel());
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reduced.removeEventListener('change', onReduced);
      driftingImages.forEach((image) => { delete image.dataset.premiumImage; image.style.removeProperty('--premium-drift'); });
      decorated.forEach((item) => { delete item.dataset.premiumScene; delete item.dataset.premiumEntered; delete item.dataset.premiumCard; });
      accents.forEach((accent) => accent.remove());
    };
  }, [pathname]);

  return null;
}
