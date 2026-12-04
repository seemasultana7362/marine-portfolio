import { JOURNEY_STOPS, PROFILE } from '../data/portfolio';

export const WAVE_SHIELD_SVG = `
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <path d="M20 3L34 8.5V19.5C34 28.2 28.2 34.4 20 37C11.8 34.4 6 28.2 6 19.5V8.5L20 3Z" stroke="#E5FAFF" stroke-width="1.6"/>
    <path d="M9.5 16.5C12.5 14.2 15.5 14.2 18.5 16.5C21.5 18.8 24.5 18.8 27.5 16.5C29 15.3 30.2 14.8 31 14.8" stroke="#94E6FB" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M9.5 22C12.5 19.7 15.5 19.7 18.5 22C21.5 24.3 24.5 24.3 27.5 22C29 20.8 30.2 20.3 31 20.3" stroke="#E5FAFF" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M12 27.2C14.6 25.5 17.2 25.5 20 27.2C22.8 28.9 25.4 28.9 28 27.2" stroke="#94E6FB" stroke-width="1.6" stroke-linecap="round"/>
  </svg>
`;

export function renderLoader(): string {
  return `
    <div id="site-loader" class="site-loader" role="dialog" aria-label="Portfolio dive entrance">
      <div class="loader-brand">
        ${WAVE_SHIELD_SVG}
      </div>
      <div class="loader-lang">EN ▾</div>

      <div class="loader-telemetry" id="loader-telemetry">
        <div>&gt; DETAIL: <span id="tele-status">CONNECTING...</span></div>
        <div>&gt; LOCATION: <span class="dim" id="tele-loc">SEARCHING...</span></div>
        <div>&gt; COORDINATES: <span class="dim" id="tele-coord">SEARCHING...</span></div>
      </div>

      <div class="loader-ring-wrap" id="loader-ring-wrap">
        <svg class="loader-ring-svg" viewBox="0 0 180 180" fill="none">
          <circle cx="90" cy="90" r="78" stroke="rgba(229,250,255,0.2)" stroke-width="1" stroke-dasharray="3 5" class="loader-ring-spin"/>
          <circle cx="90" cy="90" r="62" stroke="rgba(148,230,251,0.35)" stroke-width="1" stroke-dasharray="14 6"/>
          <circle id="loader-arc" cx="90" cy="90" r="62" stroke="#94E6FB" stroke-width="2" stroke-linecap="round"
            stroke-dasharray="389.56" stroke-dashoffset="389.56" transform="rotate(-90 90 90)"/>
        </svg>
        <div class="loader-pct" id="loader-pct">0%</div>
        <div class="t-mono" style="font-size:0.62rem;color:var(--ui-blue);">CALIBRATING MARINE TELEMETRY</div>
      </div>

      <div class="loader-intro">
        <div class="hero-display-line1">SEEMA SULTANA</div>
        <div class="hero-display-line2">MARINE PORTFOLIO</div>
        <p class="loader-subtitle">${PROFILE.shortTagline}</p>
        <p class="loader-audio-note">We use subtle ambient ocean audio to enhance your journey.</p>
        <div class="loader-actions">
          <button id="btn-begin-audio" class="btn-action btn-action--primary" type="button">
            <span>Let's Begin</span>
          </button>
          <button id="btn-begin-muted" class="btn-ghost-link" type="button">
            Enter Without Audio
          </button>
        </div>
      </div>

      <div class="corner-reticle corner-reticle--bl">
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <rect x="0.5" y="0.5" width="29" height="29" stroke="#94E6FB" stroke-opacity="0.7"/>
          <line x1="1" y1="1" x2="29" y2="29" stroke="#94E6FB" stroke-opacity="0.65"/>
        </svg>
      </div>

      <div class="corner-reticle corner-reticle--br">
        <div class="corner-copyright">
          SEEMA SULTANA<br/>
          B.E. COMPUTER SCIENCE · VTU<br/>
          PORTFOLIO EDITION 2026
        </div>
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <rect x="0.5" y="0.5" width="29" height="29" stroke="#94E6FB" stroke-opacity="0.7"/>
          <line x1="1" y1="1" x2="29" y2="29" stroke="#94E6FB" stroke-opacity="0.65"/>
          <line x1="29" y1="1" x2="1" y2="29" stroke="#94E6FB" stroke-opacity="0.65"/>
        </svg>
      </div>
    </div>
  `;
}

export function renderHeader(): string {
  return `
    <header class="header" role="banner">
      <button id="brand-home-btn" class="header__brand" type="button" aria-label="Return to Surface">
        ${WAVE_SHIELD_SVG}
        <span class="header__wordmark">
          <span class="header__wordmark-top">Seema Sultana</span>
          <span class="header__wordmark-sub">CS Engineer · Full Stack · AI/ML</span>
        </span>
      </button>

      <nav class="header__nav" aria-label="Primary Journey Navigation">
        <button class="header__link js-scramble" id="nav-journeys" type="button" data-open-chapters>Journeys</button>
        <button class="header__link js-scramble" data-goto-section="2" type="button">About</button>
        <button class="header__link js-scramble" data-goto-section="4" type="button">Projects</button>
        <button class="header__link js-scramble" data-goto-section="8" type="button">Live Demos</button>
        <button class="header__link js-scramble" data-goto-section="9" type="button">Skills</button>
        <button class="header__link js-scramble" data-goto-section="10" type="button">Experience</button>
        <button class="header__link js-scramble" data-goto-section="15" type="button">Contact</button>
        <a class="header__link js-scramble" href="${PROFILE.resumeUrl}" target="_blank" rel="noopener noreferrer">Resume ↗</a>

        <div class="header__share-wrap">
          <button id="btn-share-toggle" class="header__link js-scramble" type="button" aria-expanded="false">Share +</button>
          <div id="share-drawer" class="share-drawer" aria-hidden="true">
            <a class="btn-social" href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" title="GitHub">GH</a>
            <a class="btn-social" href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer" title="LinkedIn">IN</a>
            <a class="btn-social" href="mailto:${PROFILE.email}" title="Email">@</a>
            <button id="btn-copy-url" class="btn-social" type="button" title="Copy Portfolio Link">CP</button>
          </div>
        </div>

        <button id="btn-open-overview" class="header__pill" type="button" title="View classic scannable 2D overview">
          2D View
        </button>
      </nav>

      <div class="header__mobile-menu">
        <button class="header__pill" type="button" data-open-chapters>Map</button>
        <button class="header__pill" id="btn-open-overview-mobile" type="button">2D</button>
      </div>
    </header>
  `;
}

export function renderHud(): string {
  return `
    <aside class="hud-container" aria-label="Oceanography Telemetry HUD">
      <div class="hud-radar">
        <svg viewBox="0 0 189 189" fill="none">
          <defs>
            <linearGradient id="hudArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="100%" stop-color="#60DFFF"/>
            </linearGradient>
          </defs>
          <!-- Outer dotted ring -->
          <circle cx="94.5" cy="94.5" r="82" stroke="rgba(229,250,255,0.22)" stroke-width="1" stroke-dasharray="2 5"/>
          <!-- N/E/S/W dashed crosshairs -->
          <line x1="94.5" y1="18" x2="94.5" y2="171" stroke="rgba(229,250,255,0.22)" stroke-width="1" stroke-dasharray="3 4"/>
          <line x1="18" y1="94.5" x2="171" y2="94.5" stroke="rgba(229,250,255,0.22)" stroke-width="1" stroke-dasharray="3 4"/>
          <!-- Solid left arc -->
          <path d="M 38 140 A 72 72 0 0 1 38 49" stroke="url(#hudArcGrad)" stroke-width="2" fill="none"/>
          <!-- Accent dashed quarter arc (shifts red in threat state) -->
          <path class="hud-arc-accent" d="M 94.5 22.5 A 72 72 0 0 1 166.5 94.5" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
          <!-- Rotating inner compass dial -->
          <g id="hud-compass-ring" class="hud-compass-ring">
            <circle cx="94.5" cy="94.5" r="50" stroke="rgba(148,230,251,0.45)" stroke-width="1"/>
            <line x1="94.5" y1="38" x2="94.5" y2="48" stroke="#94E6FB" stroke-width="2"/>
            <line x1="94.5" y1="141" x2="94.5" y2="151" stroke="rgba(229,250,255,0.45)" stroke-width="1.2"/>
            <line x1="38" y1="94.5" x2="48" y2="94.5" stroke="rgba(229,250,255,0.45)" stroke-width="1.2"/>
            <line x1="141" y1="94.5" x2="151" y2="94.5" stroke="rgba(229,250,255,0.45)" stroke-width="1.2"/>
            <circle cx="94.5" cy="94.5" r="3.5" fill="#94E6FB"/>
          </g>
        </svg>
      </div>

      <div class="hud-readout">
        <div class="hud-location" id="hud-location">Bengaluru Reef</div>
        <div class="hud-meta">Discovery Progress: <strong id="hud-progress">7%</strong></div>
        <div class="hud-divider"></div>
        <div class="hud-depth-row">
          <span>Depth: <strong id="hud-depth" style="color:var(--white);font-weight:500;">5m</strong></span>
          <span class="hud-sep">|</span>
          <span>Temp: <strong id="hud-temp" style="color:var(--white);font-weight:500;">21°c</strong></span>
        </div>
      </div>
    </aside>
  `;
}

export function renderProgressSpline(): string {
  return `
    <nav class="journey-progress-container" id="journey-progress-container" aria-label="Journey Depth Progress">
      <svg class="journey-progress-svg" viewBox="0 0 43 445" fill="none">
        <!-- Concentric bottom start circle -->
        <circle cx="21" cy="432" r="8" stroke="rgba(229,250,255,0.35)" stroke-width="1"/>
        <circle cx="21" cy="432" r="3" fill="#94E6FB"/>
        <!-- Organic winding spline path from bottom to top -->
        <path id="journey-spline-path"
          d="M 21 432 C 5 390, 38 350, 19 308 C 4 268, 39 228, 22 185 C 6 142, 37 104, 21 62 C 13 38, 25 22, 21 12"
          stroke="rgba(255,255,255,0.32)" stroke-width="1.4" fill="none"/>
        <!-- Top cyan end dot -->
        <circle cx="21" cy="12" r="4" fill="#94E6FB"/>
      </svg>

      <div id="spline-markers-layer"></div>

      <div id="spline-arrow" class="spline-arrow" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <polygon points="6,0 11,11 6,8.5 1,11" fill="#94E6FB"/>
        </svg>
      </div>
    </nav>
  `;
}

export function renderScrollPrompt(): string {
  return `
    <div class="scroll-prompt-container" aria-label="Section Navigation Controls">
      <button id="btn-prev-section" class="stepper-btn" type="button" aria-label="Previous Section" title="Previous Section (Up / Left)">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M9 2.5L4.5 7L9 11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

      <button id="btn-scroll-advance" class="scroll-prompt-center" type="button" aria-label="Scroll or click to advance">
        <div class="scroll-reticle">
          <svg class="scroll-reticle-ring" viewBox="0 0 55 55" fill="none">
            <circle cx="27.5" cy="27.5" r="25.5" stroke="rgba(229,250,255,0.65)" stroke-width="1" stroke-dasharray="4 5"/>
          </svg>
          <div class="scroll-chevrons">
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="#94E6FB" stroke-width="1.3"/></svg>
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="#94E6FB" stroke-width="1.3"/></svg>
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="#94E6FB" stroke-width="1.3"/></svg>
          </div>
        </div>
        <span class="scroll-prompt-label" id="scroll-prompt-label">SCROLL TO EXPLORE · 01 / ${String(JOURNEY_STOPS.length).padStart(2, '0')}</span>
      </button>

      <button id="btn-next-section" class="stepper-btn" type="button" aria-label="Next Section" title="Next Section (Down / Right)">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M5 2.5L9.5 7L5 11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
  `;
}

export function renderAudioToggle(): string {
  const durations = [3.0, 4.4, 3.6, 5.2, 4.1, 6.1, 3.3, 5.6, 4.8, 7.2, 3.9, 6.5, 4.3];
  const heights = [10, 15, 11, 16, 13, 16, 9, 15, 12, 16, 10, 14, 11];
  const bars = durations
    .map(
      (dur, i) =>
        `<span class="audio-bar" style="--dur:${(dur * 0.35).toFixed(2)}s;--max-h:${heights[i]}px;animation-delay:${(i * 0.09).toFixed(2)}s"></span>`
    )
    .join('');

  return `
    <div class="audio-btn-container">
      <button id="btn-audio-toggle" class="btn-audio" type="button" aria-pressed="false" title="Toggle Ambient Underwater Audio">
        <span class="audio-bars" aria-hidden="true">${bars}</span>
        <span class="audio-label js-scramble">AUDIO</span>
      </button>
    </div>
  `;
}
