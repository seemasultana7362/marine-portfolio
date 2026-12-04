const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-·';

export function attachScrambleHover(el: HTMLElement): void {
  const original = el.dataset.scrambleText || el.textContent?.trim() || '';
  if (!original) return;
  el.dataset.scrambleText = original;

  let rafId = 0;

  el.addEventListener('mouseenter', () => {
    cancelAnimationFrame(rafId);
    let frame = 0;
    const totalFrames = 14;

    const tick = () => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * original.length);
      let out = '';
      for (let i = 0; i < original.length; i++) {
        const ch = original[i];
        if (ch === ' ' || ch === '·' || i < revealCount) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      el.textContent = out;
      if (frame < totalFrames) {
        rafId = requestAnimationFrame(tick);
      } else {
        el.textContent = original;
      }
    };
    rafId = requestAnimationFrame(tick);
  });

  el.addEventListener('mouseleave', () => {
    cancelAnimationFrame(rafId);
    el.textContent = original;
  });
}

export function scrambleRevealElement(el: HTMLElement, durationMs = 480): void {
  const original = el.dataset.originalText || el.textContent || '';
  el.dataset.originalText = original;
  const start = performance.now();

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / durationMs);
    const revealed = Math.floor(t * original.length);
    let out = '';
    for (let i = 0; i < original.length; i++) {
      const ch = original[i];
      if (ch === ' ' || ch === '\n' || i < revealed) {
        out += ch;
      } else {
        out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
    }
    el.textContent = out;
    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = original;
    }
  };
  requestAnimationFrame(step);
}
