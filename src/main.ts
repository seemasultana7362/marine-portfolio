import './styles/main.css';
import { OceanAudio } from './audio/OceanAudio';
import { DOC_CHAT_SAMPLES, JOURNEY_STOPS, PROFILE, PROJECTS } from './data/portfolio';
import { OceanScene } from './ocean/OceanScene';
import {
  renderAudioToggle,
  renderHeader,
  renderHud,
  renderLoader,
  renderProgressSpline,
  renderScrollPrompt,
} from './ui/chrome';
import {
  buildChaptersHTML,
  buildInteractiveDemoHTML,
  buildOverview2DHTML,
  buildSpotlightHTML,
  renderModalContainers,
} from './ui/modals';
import { renderJourneySections } from './ui/sections';
import { attachScrambleHover } from './utils/scramble';

const TOTAL_SECTIONS = JOURNEY_STOPS.length;

function getInitialParams(): { section: number; skipLoader: boolean } {
  const params = new URLSearchParams(window.location.search);
  const raw = Number(params.get('section'));
  const section = Number.isFinite(raw) && raw >= 1 && raw <= TOTAL_SECTIONS ? Math.floor(raw) : 1;
  const skipLoader = params.has('skiploader');
  return { section, skipLoader };
}

class MarinePortfolioApp {
  private ocean!: OceanScene;
  private audio = new OceanAudio();

  private currentSection = 1;
  private visitedSections = new Set<number>();
  private scrollLockedUntil = 0;
  private wheelAccumulator = 0;
  private touchStartY = 0;
  private isThreatActive = false;
  private loaderDismissed = false;

  private splinePath!: SVGPathElement;
  private splineArrow!: HTMLElement;

  constructor() {
    const { section, skipLoader } = getInitialParams();
    this.currentSection = section;

    this.mountDOM();
    this.initScene();
    this.buildSplineMarkers();
    this.bindGlobalControls();
    this.bindSectionInteractions();

    // Initialize to target section (?section=N)
    this.goToSection(this.currentSection, true);

    if (skipLoader) {
      this.dismissLoader(false);
    } else {
      this.runLoaderSequence();
    }
  }

  private mountDOM(): void {
    const app = document.getElementById('app');
    if (!app) return;

    app.innerHTML = `
      <canvas id="gl" aria-hidden="true"></canvas>
      <div class="vignette" aria-hidden="true"></div>
      ${renderLoader()}
      ${renderHeader()}
      ${renderJourneySections()}
      ${renderHud()}
      ${renderProgressSpline()}
      ${renderScrollPrompt()}
      ${renderAudioToggle()}
      ${renderModalContainers()}
    `;

    // Attach Blue Marine monospace scramble-hover to nav & audio labels
    document.querySelectorAll<HTMLElement>('.js-scramble').forEach(attachScrambleHover);
  }

  private initScene(): void {
    const canvas = document.getElementById('gl') as HTMLCanvasElement;
    this.ocean = new OceanScene(canvas);
  }

  private runLoaderSequence(): void {
    const loader = document.getElementById('site-loader');
    const arc = document.getElementById('loader-arc');
    const pctEl = document.getElementById('loader-pct');
    const teleStatus = document.getElementById('tele-status');
    const teleLoc = document.getElementById('tele-loc');
    const teleCoord = document.getElementById('tele-coord');

    if (!loader || !arc || !pctEl) return;

    const circumference = 389.56;
    const duration = 1250;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const pct = Math.round(eased * 100);

      pctEl.textContent = `${pct}%`;
      arc.setAttribute('stroke-dashoffset', String(circumference * (1 - eased)));

      if (pct >= 35 && teleLoc) {
        teleLoc.textContent = PROFILE.location.toUpperCase();
        teleLoc.classList.remove('dim');
      }
      if (pct >= 70 && teleCoord) {
        teleCoord.textContent = PROFILE.coordinates;
        teleCoord.classList.remove('dim');
      }

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        if (teleStatus) teleStatus.textContent = 'CONNECTED';
        loader.classList.add('is-ready');
      }
    };

    requestAnimationFrame(tick);

    document.getElementById('btn-begin-audio')?.addEventListener('click', () => {
      this.dismissLoader(true);
    });

    document.getElementById('btn-begin-muted')?.addEventListener('click', () => {
      this.dismissLoader(false);
    });
  }

  private dismissLoader(enableAudio: boolean): void {
    if (this.loaderDismissed) return;
    this.loaderDismissed = true;
    const loader = document.getElementById('site-loader');
    loader?.classList.add('is-hidden');

    if (enableAudio) {
      this.audio.start();
      this.syncAudioButton();
      this.audio.playSonarPing(480);
    }
  }

  private buildSplineMarkers(): void {
    const pathEl = document.getElementById('journey-spline-path');
    const layer = document.getElementById('spline-markers-layer');
    const arrow = document.getElementById('spline-arrow');

    if (!(pathEl instanceof SVGPathElement) || !layer || !arrow) return;
    this.splinePath = pathEl;
    this.splineArrow = arrow;

    const totalLen = pathEl.getTotalLength();

    JOURNEY_STOPS.forEach((stop) => {
      const pt = pathEl.getPointAtLength(stop.splinePercent * totalLen);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'spline-marker-btn';
      btn.dataset.splineSection = String(stop.section);
      btn.style.left = `${(pt.x / 43) * 100}%`;
      btn.style.top = `${(pt.y / 445) * 100}%`;
      btn.setAttribute('aria-label', `Jump to ${stop.navLabel}`);

      btn.innerHTML = `
        <span class="spline-marker-dot"></span>
        <span class="spline-tooltip">${stop.navLabel}</span>
      `;

      btn.addEventListener('click', () => {
        btn.blur();
        this.audio.playTick();
        this.goToSection(stop.section);
      });

      layer.appendChild(btn);
    });
  }

  private updateSplineIndicator(): void {
    if (!this.splinePath || !this.splineArrow) return;
    const stop = JOURNEY_STOPS[this.currentSection - 1];
    const totalLen = this.splinePath.getTotalLength();
    const dist = stop.splinePercent * totalLen;
    const pt = this.splinePath.getPointAtLength(dist);
    const nextPt = this.splinePath.getPointAtLength(Math.min(totalLen, dist + 4));
    const angleDeg = (Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * 180) / Math.PI + 90;

    this.splineArrow.style.left = `${(pt.x / 43) * 100}%`;
    this.splineArrow.style.top = `${(pt.y / 445) * 100}%`;
    this.splineArrow.style.transform = `rotate(${angleDeg}deg)`;

    document.querySelectorAll<HTMLElement>('.spline-marker-btn').forEach((btn) => {
      const sec = Number(btn.dataset.splineSection);
      btn.classList.toggle('is-active', sec === this.currentSection);
      btn.classList.toggle('is-visited', this.visitedSections.has(sec));
    });
  }

  private goToSection(sectionNum: number, instant = false): void {
    const target = Math.max(1, Math.min(TOTAL_SECTIONS, sectionNum));
    const changed = target !== this.currentSection;
    this.currentSection = target;
    this.visitedSections.add(target);

    // Clear threat state when leaving Section 5
    if (target !== 5 && this.isThreatActive) {
      this.setThreatMode(false);
    }

    // Update Three.js camera spline progress
    const progress = (target - 1) / (TOTAL_SECTIONS - 1);
    if (instant) {
      this.ocean.jumpToProgress(progress);
    } else {
      this.ocean.setProgress(progress);
      if (changed) this.audio.playSonarPing(420 + target * 18);
    }

    // Update active/past classes on spatial sections
    document.querySelectorAll<HTMLElement>('.journey-section').forEach((secEl) => {
      const n = Number(secEl.dataset.section);
      secEl.classList.toggle('is-active', n === target);
      secEl.classList.toggle('is-past', n < target);
      if (n === target) secEl.scrollTop = 0;
    });

    // Update URL ?section=N cleanly without reload (exact Blue Marine pattern)
    const url = new URL(window.location.href);
    url.searchParams.set('section', String(target));
    window.history.replaceState({}, '', url.toString());

    this.updateHud();
    this.updateSplineIndicator();
    this.updateScrollPrompt();
  }

  private updateHud(): void {
    const stop = JOURNEY_STOPS[this.currentSection - 1];
    const locEl = document.getElementById('hud-location');
    const progEl = document.getElementById('hud-progress');
    const depthEl = document.getElementById('hud-depth');
    const tempEl = document.getElementById('hud-temp');
    const compass = document.getElementById('hud-compass-ring');

    const discoveryPct = Math.round((this.visitedSections.size / TOTAL_SECTIONS) * 100);
    if (locEl) locEl.textContent = stop.location;
    if (progEl) progEl.textContent = `${discoveryPct}%`;
    if (depthEl) depthEl.textContent = `${stop.depth}m`;
    if (tempEl) tempEl.textContent = `${stop.temp}°c`;
    if (compass) {
      const rot = (this.currentSection - 1) * 24;
      compass.style.transform = `rotate(${rot}deg)`;
    }
  }

  private updateScrollPrompt(): void {
    const label = document.getElementById('scroll-prompt-label');
    const prevBtn = document.getElementById('btn-prev-section') as HTMLButtonElement | null;
    const nextBtn = document.getElementById('btn-next-section') as HTMLButtonElement | null;

    if (label) {
      const idx = String(this.currentSection).padStart(2, '0');
      const total = String(TOTAL_SECTIONS).padStart(2, '0');
      label.textContent =
        this.currentSection < TOTAL_SECTIONS
          ? `SCROLL TO EXPLORE · ${idx} / ${total}`
          : `END OF JOURNEY · ${idx} / ${total}`;
    }
    if (prevBtn) prevBtn.disabled = this.currentSection <= 1;
    if (nextBtn) nextBtn.disabled = this.currentSection >= TOTAL_SECTIONS;
  }

  private setThreatMode(active: boolean): void {
    this.isThreatActive = active;
    document.body.classList.toggle('is-threat', active);
    this.ocean.setThreat(active);

    const btn = document.getElementById('btn-threat-toggle');
    const badge = document.getElementById('iot-status-badge');
    const reticle = document.getElementById('iot-reticle');

    if (btn) {
      btn.textContent = active
        ? 'Activate Federated DP Shield'
        : 'Simulate Unprotected IoT Intrusion';
      btn.className = active
        ? 'btn-action btn-action--mint btn-action--sm'
        : 'btn-action btn-action--threat btn-action--sm';
    }
    if (badge) {
      badge.textContent = active ? '⚠ INTRUSION ALERT: CENTRALIZED LEAK' : 'DP SHIELD ACTIVE';
      badge.style.color = active ? 'var(--threat-red)' : 'var(--ui-blue)';
      badge.style.borderColor = active ? 'var(--threat-red)' : 'rgba(148,230,251,0.55)';
    }
    if (reticle) {
      reticle.classList.toggle('marker-reticle--red', active);
    }
  }

  private syncAudioButton(): void {
    const btn = document.getElementById('btn-audio-toggle');
    if (!btn) return;
    btn.classList.toggle('is-active', this.audio.active);
    btn.setAttribute('aria-pressed', String(this.audio.active));
  }

  private isAnyModalOpen(): boolean {
    return Boolean(document.querySelector('.modal-backdrop.is-open'));
  }

  private bindGlobalControls(): void {
    // Wheel scrolling along the 3D spline with Blue Marine deceleration snapping
    window.addEventListener(
      'wheel',
      (e) => {
        if (!this.loaderDismissed || this.isAnyModalOpen()) return;

        // Allow internal scroll if active section overflows vertically on small screens
        const activeSec = document.querySelector<HTMLElement>('.journey-section.is-active');
        if (activeSec && activeSec.scrollHeight > activeSec.clientHeight + 8) {
          const atTop = activeSec.scrollTop <= 2;
          const atBottom =
            activeSec.scrollTop + activeSec.clientHeight >= activeSec.scrollHeight - 2;
          if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
            return;
          }
        }

        const now = performance.now();
        if (now < this.scrollLockedUntil) return;

        this.wheelAccumulator += e.deltaY;
        if (Math.abs(this.wheelAccumulator) >= 55) {
          const dir = this.wheelAccumulator > 0 ? 1 : -1;
          this.wheelAccumulator = 0;
          this.scrollLockedUntil = now + 720;
          this.goToSection(this.currentSection + dir);
        }
      },
      { passive: true }
    );

    // Touch swipe navigation on mobile
    window.addEventListener(
      'touchstart',
      (e) => {
        this.touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    window.addEventListener(
      'touchend',
      (e) => {
        if (!this.loaderDismissed || this.isAnyModalOpen()) return;
        const dy = this.touchStartY - e.changedTouches[0].clientY;
        if (Math.abs(dy) > 58) {
          this.goToSection(this.currentSection + (dy > 0 ? 1 : -1));
        }
      },
      { passive: true }
    );

    // Keyboard navigation (Arrows, PageUp/Down, Escape closes modals)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeAllModals();
        return;
      }
      if (!this.loaderDismissed || this.isAnyModalOpen()) return;

      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        this.goToSection(this.currentSection + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        this.goToSection(this.currentSection - 1);
      }
    });

    // Header brand & section jump buttons
    document.getElementById('brand-home-btn')?.addEventListener('click', () => {
      this.audio.playTick();
      this.goToSection(1);
    });

    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;

      const gotoBtn = target.closest<HTMLElement>('[data-goto-section]');
      if (gotoBtn) {
        const sec = Number(gotoBtn.dataset.gotoSection);
        if (sec) {
          this.audio.playTick();
          this.closeAllModals();
          this.goToSection(sec);
        }
        return;
      }

      const spotlightTrigger = target.closest<HTMLElement>('[data-open-spotlight]');
      if (spotlightTrigger) {
        const id = spotlightTrigger.dataset.openSpotlight;
        const mode = (spotlightTrigger.dataset.spotlightMode as 'overview' | 'demo') || 'overview';
        if (id) {
          this.audio.playTick();
          this.openSpotlight(id, mode);
        }
        return;
      }

      const chapterOpen = target.closest<HTMLElement>('[data-open-chapters]');
      if (chapterOpen) {
        this.audio.playTick();
        this.openChaptersModal();
        return;
      }

      const chapterJump = target.closest<HTMLElement>('[data-jump-chapter]');
      if (chapterJump) {
        const sec = Number(chapterJump.dataset.jumpChapter);
        this.audio.playTick();
        this.closeAllModals();
        this.goToSection(sec);
        return;
      }

      if (target.closest('[data-open-overview-card]')) {
        this.audio.playTick();
        this.openOverviewModal();
      }
    });

    // Bottom stepper controls
    document.getElementById('btn-prev-section')?.addEventListener('click', () => {
      this.audio.playTick();
      this.goToSection(this.currentSection - 1);
    });

    document.getElementById('btn-next-section')?.addEventListener('click', () => {
      this.audio.playTick();
      this.goToSection(this.currentSection + 1);
    });

    document.getElementById('btn-scroll-advance')?.addEventListener('click', () => {
      this.audio.playTick();
      this.goToSection(this.currentSection < TOTAL_SECTIONS ? this.currentSection + 1 : 1);
    });

    // Audio equalizer toggle
    document.getElementById('btn-audio-toggle')?.addEventListener('click', () => {
      this.audio.toggle();
      this.syncAudioButton();
    });

    // Share + expandable drawer
    const shareBtn = document.getElementById('btn-share-toggle');
    const shareDrawer = document.getElementById('share-drawer');
    shareBtn?.addEventListener('click', () => {
      const open = shareDrawer?.classList.toggle('is-open') ?? false;
      shareBtn.setAttribute('aria-expanded', String(open));
      shareDrawer?.setAttribute('aria-hidden', String(!open));
      shareBtn.textContent = open ? 'Share −' : 'Share +';
    });

    document.getElementById('btn-copy-url')?.addEventListener('click', () => {
      void navigator.clipboard?.writeText(window.location.href);
      const copyBtn = document.getElementById('btn-copy-url');
      if (copyBtn) {
        copyBtn.textContent = 'OK';
        window.setTimeout(() => {
          copyBtn.textContent = 'CP';
        }, 1200);
      }
    });

    // 2D Overview modal triggers
    const openOverview = () => {
      this.audio.playTick();
      this.openOverviewModal();
    };
    document.getElementById('btn-open-overview')?.addEventListener('click', openOverview);
    document.getElementById('btn-open-overview-mobile')?.addEventListener('click', openOverview);

    // Close modals via close buttons or clicking backdrop
    document.getElementById('btn-close-spotlight')?.addEventListener('click', () => this.closeAllModals());
    document.getElementById('btn-close-chapters')?.addEventListener('click', () => this.closeAllModals());
    document.getElementById('btn-close-overview')?.addEventListener('click', () => this.closeAllModals());

    document.querySelectorAll<HTMLElement>('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) this.closeAllModals();
      });
    });
  }

  private bindSectionInteractions(): void {
    // Section 5: Threat / Federated DP Shield toggle
    document.getElementById('btn-threat-toggle')?.addEventListener('click', () => {
      this.audio.playTick();
      this.setThreatMode(!this.isThreatActive);
    });

    // Section 6: Interactive SHAP Churn Risk Slider
    const churnSlider = document.getElementById('churn-slider') as HTMLInputElement | null;
    const renderSectionShap = (risk: number) => {
      const display = document.getElementById('churn-risk-display');
      const bars = document.getElementById('section-shap-bars');
      if (display) {
        display.textContent = `${risk}% CHURN RISK`;
        display.style.color =
          risk > 55 ? 'var(--threat-red)' : risk > 30 ? 'var(--yellow)' : 'var(--mint)';
      }
      if (!bars) return;
      const items = [
        { label: 'Month-to-Month', val: Math.round(risk * 0.92), risk: risk > 45 },
        { label: 'Monthly Charges', val: Math.round(28 + risk * 0.62), risk: risk > 50 },
        { label: 'Short Tenure', val: Math.round(18 + risk * 0.72), risk: risk > 42 },
        { label: 'Tech Support', val: Math.round(100 - risk * 0.85), risk: false },
      ];
      bars.innerHTML = items
        .map(
          (item) => `
            <div class="shap-row">
              <span>${item.label}</span>
              <div class="shap-track"><div class="shap-fill ${item.risk ? 'shap-fill--risk' : ''}" style="width:${item.val}%"></div></div>
              <span style="text-align:right;">${item.risk ? '+' : '-'}${(item.val / 100).toFixed(2)}</span>
            </div>
          `
        )
        .join('');
    };
    if (churnSlider) {
      renderSectionShap(Number(churnSlider.value));
      churnSlider.addEventListener('input', () => renderSectionShap(Number(churnSlider.value)));
    }

    // Section 8: Interactive Live Demo Hub tabs
    const demoViewport = document.getElementById('demo-hub-viewport');
    document.querySelectorAll<HTMLElement>('[data-hub-project]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const id = tab.dataset.hubProject;
        const proj = PROJECTS.find((p) => p.id === id);
        if (!proj || !demoViewport) return;

        document.querySelectorAll('[data-hub-project]').forEach((el) => el.classList.remove('is-active'));
        tab.classList.add('is-active');
        this.audio.playTick();

        demoViewport.innerHTML = buildInteractiveDemoHTML(proj);
        this.bindInteractiveDemoControls(demoViewport);
      });
    });

    // Section 9: Underwater Skills Lab category filter
    const filterBar = document.getElementById('skills-filter-bar');
    filterBar?.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-skill-filter]');
      if (!btn) return;
      const filter = btn.dataset.skillFilter || 'all';
      this.audio.playTick();

      filterBar.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
      btn.classList.add('is-active');

      document.querySelectorAll<HTMLElement>('[data-skill-pod]').forEach((pod) => {
        const match = filter === 'all' || pod.dataset.skillPod === filter;
        pod.classList.toggle('is-dimmed', !match);
        pod.classList.toggle('is-highlighted', filter !== 'all' && match);
      });
    });

    // Section 14: Interactive Quiz
    const quizEl = document.getElementById('portfolio-quiz');
    quizEl?.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-quiz-choice]');
      if (!btn) return;
      this.audio.playTick();

      const isCorrect = btn.dataset.quizChoice === 'correct';
      quizEl.querySelectorAll('.quiz-btn').forEach((b) => {
        b.classList.remove('is-correct', 'is-wrong');
      });
      btn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

      const fb = document.getElementById('quiz-feedback');
      if (fb) {
        fb.textContent = isCorrect
          ? 'VERIFIED — DOC-CHAT-AI COMPILES STRUCTURED QUERIES INTO DETERMINISTIC PANDAS OPERATIONS WITH EXACT (DOC_ID, PAGE, ROW, COL) CITATIONS.'
          : 'TRY AGAIN — HINT: DOC-CHAT-AI ELIMINATES LLM ARITHMETIC USING A DETERMINISTIC PYTHON DATAFRAME ENGINE.';
        fb.style.color = isCorrect ? 'var(--mint)' : 'var(--yellow)';
      }
    });

    // Section 15: Contact Transmission Form
    const form = document.getElementById('contact-form') as HTMLFormElement | null;
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const subject = String(data.get('subject') || 'Portfolio Inquiry').trim();
      const message = String(data.get('message') || '').trim();

      const status = document.getElementById('contact-form-status');
      if (status) {
        status.textContent = `TRANSMISSION READY FOR ${name.toUpperCase()} — OPENING MAIL CLIENT TO ${PROFILE.email}`;
      }
      this.audio.playSonarPing(620);

      const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `From: ${name} (${email})\n\n${message}`
      )}`;
      window.open(mailto, '_blank');
      form.reset();
    });
  }

  private bindInteractiveDemoControls(container: HTMLElement): void {
    // Federated IoT simulator controls
    const epsSlider = container.querySelector<HTMLInputElement>('#fl-eps-slider');
    const roundsSlider = container.querySelector<HTMLInputElement>('#fl-rounds-slider');
    if (epsSlider && roundsSlider) {
      const updateFL = () => {
        const eps = Number(epsSlider.value);
        const rounds = Number(roundsSlider.value);
        const acc = Math.min(97.9, 86.2 + Math.log(eps + 1) * 3.1 + rounds * 0.12).toFixed(1);
        const commSaved = Math.min(62.5, 22 + rounds * 0.72).toFixed(1);
        const priv = eps <= 2.5 ? 'STRONG DP' : eps <= 5.0 ? 'BALANCED DP' : 'RELAXED DP';

        const epsVal = container.querySelector('#fl-eps-val');
        const rndVal = container.querySelector('#fl-rounds-val');
        const accOut = container.querySelector('#fl-acc-out');
        const commOut = container.querySelector('#fl-comm-out');
        const privOut = container.querySelector('#fl-priv-out');
        const logOut = container.querySelector('#fl-log-out');

        if (epsVal) epsVal.textContent = eps.toFixed(1);
        if (rndVal) rndVal.textContent = String(rounds);
        if (accOut) accOut.textContent = `${acc}%`;
        if (commOut) commOut.textContent = `${commSaved}%`;
        if (privOut) privOut.textContent = priv;
        if (logOut) {
          logOut.textContent = `[Flower Server] Round ${rounds}/${rounds} · 12 IoT Edge Nodes · Opacus DP (ε=${eps.toFixed(
            1
          )}, δ=1e-5) · Accuracy ${acc}% · Adaptive Comm Compression saved ${commSaved}% bandwidth.`;
        }
      };
      epsSlider.addEventListener('input', updateFL);
      roundsSlider.addEventListener('input', updateFL);
      updateFL();
    }

    // Churn modal simulator controls
    const tenureSlider = container.querySelector<HTMLInputElement>('#modal-tenure-slider');
    const chargeSlider = container.querySelector<HTMLInputElement>('#modal-charge-slider');
    if (tenureSlider && chargeSlider) {
      const updateChurn = () => {
        const tenure = Number(tenureSlider.value);
        const charge = Number(chargeSlider.value);
        const rawRisk = Math.round(Math.max(8, Math.min(92, 48 + (charge - 60) * 0.55 - tenure * 0.72)));

        const tVal = container.querySelector('#modal-tenure-val');
        const cVal = container.querySelector('#modal-charge-val');
        const probEl = container.querySelector<HTMLElement>('#modal-churn-prob');
        const drvEl = container.querySelector<HTMLElement>('#modal-churn-driver');
        const actEl = container.querySelector<HTMLElement>('#modal-churn-action');
        const barsEl = container.querySelector<HTMLElement>('#modal-shap-bars');

        if (tVal) tVal.textContent = String(tenure);
        if (cVal) cVal.textContent = String(charge);
        if (probEl) {
          probEl.textContent = `${rawRisk}%`;
          probEl.style.color =
            rawRisk > 55 ? 'var(--threat-red)' : rawRisk > 32 ? 'var(--yellow)' : 'var(--mint)';
        }
        if (drvEl) drvEl.textContent = charge > 75 ? 'HIGH MONTHLY CHARGE' : tenure < 16 ? 'EARLY TENURE' : 'LOYAL CONTRACT';
        if (actEl) actEl.textContent = rawRisk > 50 ? 'OFFER ANNUAL PLAN' : rawRisk > 30 ? 'PRIORITY SUPPORT' : 'MAINTAIN CADENCE';

        if (barsEl) {
          const rows = [
            { name: 'Contract Type', pct: Math.min(96, Math.round(rawRisk * 0.95)), risk: rawRisk > 45 },
            { name: 'Monthly Charges', pct: Math.round(((charge - 20) / 100) * 90 + 10), risk: charge > 70 },
            { name: 'Tenure Stability', pct: Math.round((tenure / 60) * 90 + 10), risk: false },
          ];
          barsEl.innerHTML = rows
            .map(
              (r) => `
                <div class="shap-row">
                  <span>${r.name}</span>
                  <div class="shap-track"><div class="shap-fill ${r.risk ? 'shap-fill--risk' : ''}" style="width:${r.pct}%"></div></div>
                  <span style="text-align:right;">${r.risk ? '+' : '-'}${(r.pct / 100).toFixed(2)}</span>
                </div>
              `
            )
            .join('');
        }
      };
      tenureSlider.addEventListener('input', updateChurn);
      chargeSlider.addEventListener('input', updateChurn);
      updateChurn();
    }

    // DOC-CHAT-AI sample query switcher
    container.querySelectorAll<HTMLElement>('[data-docchat-sample]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.docchatSample) || 0;
        const sample = DOC_CHAT_SAMPLES[idx];
        if (!sample) return;

        container.querySelectorAll('[data-docchat-sample]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        this.audio.playTick();

        const qEl = container.querySelector('#dc-question');
        const aEl = container.querySelector('#dc-answer');
        const cEl = container.querySelector('#dc-citation');
        const codeEl = container.querySelector('#dc-code');

        if (qEl) qEl.textContent = sample.question;
        if (aEl) aEl.textContent = sample.answer;
        if (cEl) cEl.textContent = sample.citation;
        if (codeEl) {
          codeEl.textContent = `# Retriever: ${sample.retriever}\n# Parser:    ${sample.fallback}\n# Deterministic Pandas Execution (Zero LLM Arithmetic):\n${sample.operation}`;
        }
      });
    });
  }

  private openSpotlight(projectId: string, mode: 'overview' | 'demo'): void {
    const project = PROJECTS.find((p) => p.id === projectId);
    const modal = document.getElementById('spotlight-modal');
    const content = document.getElementById('spotlight-content');
    if (!project || !modal || !content) return;

    this.closeAllModals();
    content.innerHTML = buildSpotlightHTML(project, mode);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');

    // Tab switching inside modal
    content.querySelectorAll<HTMLElement>('[data-spotlight-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const tab = tabBtn.dataset.spotlightTab;
        this.audio.playTick();
        content.querySelectorAll('[data-spotlight-tab]').forEach((b) => b.classList.remove('is-active'));
        tabBtn.classList.add('is-active');

        const overviewPane = content.querySelector<HTMLElement>('#spotlight-pane-overview');
        const demoPane = content.querySelector<HTMLElement>('#spotlight-pane-demo');
        if (overviewPane) overviewPane.style.display = tab === 'overview' ? 'block' : 'none';
        if (demoPane) demoPane.style.display = tab === 'demo' ? 'block' : 'none';
      });
    });

    this.bindInteractiveDemoControls(content);
  }

  private openChaptersModal(): void {
    const modal = document.getElementById('chapters-modal');
    const content = document.getElementById('chapters-content');
    if (!modal || !content) return;

    this.closeAllModals();
    content.innerHTML = buildChaptersHTML(this.currentSection);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  private openOverviewModal(): void {
    const modal = document.getElementById('overview-modal');
    const content = document.getElementById('overview-content');
    if (!modal || !content) return;

    this.closeAllModals();
    content.innerHTML = buildOverview2DHTML();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  private closeAllModals(): void {
    document.querySelectorAll<HTMLElement>('.modal-backdrop').forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
  }
}

new MarinePortfolioApp();
