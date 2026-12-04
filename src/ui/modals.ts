import {
  ACHIEVEMENTS,
  DOC_CHAT_SAMPLES,
  EDUCATION,
  EXPERIENCES,
  JOURNEY_STOPS,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  ProjectItem,
  RESEARCH,
  SKILL_CATEGORIES,
} from '../data/portfolio';

export function renderModalContainers(): string {
  return `
    <!-- Full-screen Project Spotlight Modal -->
    <div id="spotlight-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-hidden="true">
      <button id="btn-close-spotlight" class="modal-close-btn" type="button" aria-label="Close Spotlight">✕</button>
      <div class="modal-shell" id="spotlight-content"></div>
    </div>

    <!-- Journey Chapter Map Modal -->
    <div id="chapters-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-hidden="true">
      <button id="btn-close-chapters" class="modal-close-btn" type="button" aria-label="Close Journey Map">✕</button>
      <div class="modal-shell" id="chapters-content"></div>
    </div>

    <!-- Classic 2D Scannable Full Portfolio Overview Modal -->
    <div id="overview-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-hidden="true">
      <button id="btn-close-overview" class="modal-close-btn" type="button" aria-label="Close 2D Overview">✕</button>
      <div class="modal-shell" id="overview-content"></div>
    </div>
  `;
}

export function buildSpotlightHTML(project: ProjectItem, initialTab: 'overview' | 'demo' = 'overview'): string {
  const tagsHtml = project.techStack.map((t) => `<span class="tech-chip tech-chip--accent">${t}</span>`).join('');
  const highlightsHtml = project.highlights.map((h) => `<li>${h}</li>`).join('');

  return `
    <div class="marker-row">
      <span class="marker-reticle ${project.liveDemoUrl ? 'marker-reticle--mint' : ''}"></span>
      <span class="section-eyebrow">PROJECT SPOTLIGHT ${project.number} / 04 · ${project.coordinates} · DEPTH ${project.depth}M</span>
    </div>

    <h2 class="section-heading" style="margin-bottom:0.45rem;">${project.title}</h2>
    <p class="t-mono" style="font-size:0.64rem;color:var(--ui-blue);">${project.tags.join(' · ')}</p>

    <div class="modal-tab-bar">
      <button class="filter-pill ${initialTab === 'overview' ? 'is-active' : ''}" data-spotlight-tab="overview" type="button">
        Project Dossier
      </button>
      <button class="filter-pill ${initialTab === 'demo' ? 'is-active' : ''}" data-spotlight-tab="demo" type="button">
        ${project.liveDemoUrl ? 'Live Deployed Demo' : 'Interactive Live Simulation'}
      </button>
      ${
        project.liveDemoUrl
          ? `<a class="filter-pill" href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer">Open Live Site ↗</a>`
          : ''
      }
      ${
        project.githubUrl
          ? `<a class="filter-pill" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>`
          : ''
      }
    </div>

    <div id="spotlight-pane-overview" style="display:${initialTab === 'overview' ? 'block' : 'none'}">
      <img class="spotlight-img" src="${project.image}" alt="${project.imageAlt}" />
      <div class="spotlight-columns">
        <div>
          <p class="t-mono" style="font-size:0.62rem;color:var(--ui-blue);margin-bottom:0.4rem;">OVERVIEW</p>
          <p class="section-body" style="max-width:none;margin-bottom:1.15rem;">${project.summary}</p>

          <p class="t-mono" style="font-size:0.62rem;color:var(--yellow);margin-bottom:0.4rem;">THE CHALLENGE</p>
          <p class="section-body" style="max-width:none;margin-bottom:1.15rem;">${project.problem}</p>

          <p class="t-mono" style="font-size:0.62rem;color:var(--mint);margin-bottom:0.4rem;">ARCHITECTED SOLUTION</p>
          <p class="section-body" style="max-width:none;">${project.solution}</p>
        </div>

        <div>
          <div class="bm-card" style="margin-bottom:1rem;">
            <p class="t-mono" style="font-size:0.6rem;color:var(--ui-blue);margin-bottom:0.65rem;">KEY HIGHLIGHTS</p>
            <ul class="exp-bullets" style="margin-top:0;">${highlightsHtml}</ul>
          </div>

          <div class="bm-card">
            <p class="t-mono" style="font-size:0.6rem;color:var(--ui-blue);margin-bottom:0.55rem;">TECH STACK</p>
            <div class="tag-row" style="margin-top:0;">${tagsHtml}</div>
          </div>

          <div class="btn-row">
            ${
              project.liveDemoUrl
                ? `<a class="btn-action btn-action--mint btn-action--sm" href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer">View Live Demo ↗</a>`
                : ''
            }
            ${
              project.githubUrl
                ? `<a class="btn-action btn-action--primary btn-action--sm" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">View GitHub Repo ↗</a>`
                : ''
            }
          </div>
        </div>
      </div>
    </div>

    <div id="spotlight-pane-demo" style="display:${initialTab === 'demo' ? 'block' : 'none'}">
      ${buildInteractiveDemoHTML(project)}
    </div>
  `;
}

export function buildInteractiveDemoHTML(project: ProjectItem): string {
  if (project.demoType === 'iframe' && project.liveDemoUrl) {
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.85rem;">
        <div>
          <p class="t-mono" style="font-size:0.62rem;color:var(--mint);">LIVE PRODUCTION DEPLOYMENT · VERCEL</p>
          <p style="font-size:0.86rem;color:rgba(229,250,255,0.85);margin-top:0.2rem;">${project.liveDemoUrl}</p>
        </div>
        <a class="btn-action btn-action--mint btn-action--sm" href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer">
          Open Fullscreen ↗
        </a>
      </div>
      <div class="demo-iframe-wrap" style="height:26rem;">
        <iframe src="${project.liveDemoUrl}" title="${project.title} Live Demo" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    `;
  }

  if (project.demoType === 'federated') {
    return `
      <div class="bm-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
          <div>
            <p class="t-mono" style="font-size:0.62rem;color:var(--ui-blue);">INTERACTIVE FEDERATED LEARNING & OPACUS DP SIMULATOR</p>
            <p style="font-size:0.88rem;color:rgba(229,250,255,0.84);margin-top:0.25rem;">
              Adjust the Differential Privacy budget (ε) and Federated Round count on UNSW-NB15 distributed IoT clients to observe accuracy vs. privacy &amp; communication overhead.
            </p>
          </div>
          <a class="btn-action btn-action--primary btn-action--sm" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;margin-top:1.1rem;">
          <div>
            <label class="t-mono" style="font-size:0.58rem;color:var(--ui-blue);">
              PRIVACY BUDGET (ε): <span id="fl-eps-val">2.4</span>
            </label>
            <input id="fl-eps-slider" class="bm-range" type="range" min="0.5" max="8.0" step="0.1" value="2.4" />
          </div>
          <div>
            <label class="t-mono" style="font-size:0.58rem;color:var(--ui-blue);">
              FEDERATED ROUNDS: <span id="fl-rounds-val">25</span>
            </label>
            <input id="fl-rounds-slider" class="bm-range" type="range" min="5" max="50" step="1" value="25" />
          </div>
        </div>

        <div class="sim-grid">
          <div class="sim-stat">
            <div class="fact-label">INTRUSION DETECTION ACCURACY</div>
            <div class="sim-stat-val" id="fl-acc-out">94.8%</div>
          </div>
          <div class="sim-stat">
            <div class="fact-label">COMM. OVERHEAD SAVED</div>
            <div class="sim-stat-val" style="color:var(--mint);" id="fl-comm-out">41.2%</div>
          </div>
          <div class="sim-stat">
            <div class="fact-label">SECURE AGGREGATION</div>
            <div class="sim-stat-val" style="color:var(--yellow);" id="fl-priv-out">STRONG DP</div>
          </div>
        </div>

        <div class="sim-code" id="fl-log-out">
[Flower Server] Round 25/25 · 12 IoT Edge Nodes · Opacus DP (ε=2.4, δ=1e-5) · Secure Aggregation VERIFIED · Raw telemetry retained locally on edge devices.
        </div>
      </div>
    `;
  }

  if (project.demoType === 'churn') {
    return `
      <div class="bm-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
          <div>
            <p class="t-mono" style="font-size:0.62rem;color:var(--ui-blue);">INTERACTIVE XGBOOST + SHAP EXPLAINABLE CHURN PREDICTOR</p>
            <p style="font-size:0.88rem;color:rgba(229,250,255,0.84);margin-top:0.25rem;">
              Adjust customer tenure &amp; monthly spend to inspect real-time churn probability and ranked SHAP feature attribution bars.
            </p>
          </div>
          <a class="btn-action btn-action--primary btn-action--sm" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;margin-top:1rem;">
          <div>
            <label class="t-mono" style="font-size:0.58rem;color:var(--ui-blue);">
              CUSTOMER TENURE (MONTHS): <span id="modal-tenure-val">14</span>
            </label>
            <input id="modal-tenure-slider" class="bm-range" type="range" min="1" max="60" value="14" />
          </div>
          <div>
            <label class="t-mono" style="font-size:0.58rem;color:var(--ui-blue);">
              MONTHLY CHARGES ($): <span id="modal-charge-val">82</span>
            </label>
            <input id="modal-charge-slider" class="bm-range" type="range" min="20" max="120" value="82" />
          </div>
        </div>

        <div class="sim-grid">
          <div class="sim-stat">
            <div class="fact-label">PREDICTED CHURN RISK</div>
            <div class="sim-stat-val" id="modal-churn-prob">61%</div>
          </div>
          <div class="sim-stat">
            <div class="fact-label">TOP SHAP DRIVER</div>
            <div class="sim-stat-val" style="font-size:1.15rem;color:var(--yellow);" id="modal-churn-driver">MONTH-TO-MONTH</div>
          </div>
          <div class="sim-stat">
            <div class="fact-label">RETENTION ACTION</div>
            <div class="sim-stat-val" style="font-size:1.1rem;color:var(--mint);" id="modal-churn-action">OFFER ANNUAL PLAN</div>
          </div>
        </div>

        <div class="shap-bars" id="modal-shap-bars"></div>
      </div>
    `;
  }

  // DOC-CHAT-AI interactive citation-first query simulator
  const sampleBtns = DOC_CHAT_SAMPLES.map(
    (s, idx) =>
      `<button class="filter-pill ${idx === 0 ? 'is-active' : ''}" data-docchat-sample="${idx}" type="button">Query 0${idx + 1}</button>`
  ).join('');
  const first = DOC_CHAT_SAMPLES[0];

  return `
    <div class="bm-card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
        <div>
          <p class="t-mono" style="font-size:0.62rem;color:var(--mint);">INTERACTIVE CITATION-FIRST DOCUMENT Q&amp;A CONSOLE</p>
          <p style="font-size:0.88rem;color:rgba(229,250,255,0.84);margin-top:0.25rem;">
            Test how DOC-CHAT-AI routes PDF questions via Sentence Transformers + FAISS (or ColPali visual fallback) and computes exact answers with zero LLM arithmetic.
          </p>
        </div>
        <a class="btn-action btn-action--primary btn-action--sm" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>
      </div>

      <div class="skills-filter-bar" style="margin:0.9rem 0;">${sampleBtns}</div>

      <div class="fact-box" style="margin-bottom:0.75rem;">
        <div class="fact-label">USER QUESTION</div>
        <div class="fact-value" id="dc-question">${first.question}</div>
      </div>

      <div class="sim-grid" style="grid-template-columns:1fr 1fr;">
        <div class="sim-stat">
          <div class="fact-label">VERIFIED DETERMINISTIC ANSWER</div>
          <div class="sim-stat-val" style="font-size:1.18rem;color:var(--mint);" id="dc-answer">${first.answer}</div>
        </div>
        <div class="sim-stat">
          <div class="fact-label">EXACT SOURCE CITATION</div>
          <div class="sim-stat-val" style="font-size:0.82rem;font-family:var(--font-mono);color:var(--yellow);" id="dc-citation">${first.citation}</div>
        </div>
      </div>

      <div class="sim-code" id="dc-code">
# Retriever: ${first.retriever}
# Parser:    ${first.fallback}
# Deterministic Pandas Execution (Zero LLM Arithmetic):
${first.operation}
      </div>
    </div>
  `;
}

export function buildChaptersHTML(currentSection: number): string {
  const cards = JOURNEY_STOPS.map(
    (stop) => `
      <button class="chapter-card ${stop.section === currentSection ? 'is-current' : ''}" data-jump-chapter="${stop.section}" type="button">
        <div class="t-mono" style="font-size:0.56rem;color:var(--ui-blue);">SECTION ${String(stop.section).padStart(2, '0')} · ${stop.depth}M DEPTH</div>
        <div class="t-title" style="font-size:1.12rem;color:var(--white);margin-top:0.2rem;">${stop.navLabel.replace(/^\d+\s*·\s*/, '')}</div>
        <div class="t-mono" style="font-size:0.52rem;color:rgba(229,250,255,0.62);margin-top:0.25rem;">${stop.location}</div>
      </button>
    `
  ).join('');

  return `
    <div class="marker-row">
      <span class="marker-reticle"></span>
      <span class="section-eyebrow">MARINE PORTFOLIO EXPEDITION MAP · 15 WAYPOINTS</span>
    </div>
    <h2 class="section-heading">Jump To Any Depth</h2>
    <p class="section-body">Select any waypoint below to navigate the 3D ocean camera directly to that chapter of Seema Sultana's portfolio.</p>
    <div class="chapter-grid">${cards}</div>
  `;
}

export function buildOverview2DHTML(): string {
  const projectCards = PROJECTS.map(
    (p) => `
      <div class="bm-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.8rem;">
        <div>
          <img src="${p.image}" alt="${p.imageAlt}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border:1px solid rgba(148,230,251,0.28);margin-bottom:0.8rem;"/>
          <div class="t-mono" style="font-size:0.56rem;color:var(--ui-blue);">${p.number} · ${p.tags.join(' · ')}</div>
          <h4 class="t-title" style="font-size:1.2rem;color:var(--white);margin:0.3rem 0;">${p.title}</h4>
          <p style="font-size:0.84rem;line-height:1.5;color:rgba(229,250,255,0.84);">${p.summary}</p>
          <div class="tag-row">${p.techStack.map((t) => `<span class="tech-chip">${t}</span>`).join('')}</div>
        </div>
        <div class="btn-row" style="margin-top:0.4rem;">
          <button class="btn-action btn-action--sm" data-open-spotlight="${p.id}" data-spotlight-mode="overview" type="button">Details</button>
          <button class="btn-action btn-action--mint btn-action--sm" data-open-spotlight="${p.id}" data-spotlight-mode="demo" type="button">Live Demo</button>
          ${p.liveDemoUrl ? `<a class="btn-ghost-link" href="${p.liveDemoUrl}" target="_blank" rel="noopener noreferrer">Open Site ↗</a>` : ''}
          ${p.githubUrl ? `<a class="btn-ghost-link" href="${p.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ''}
        </div>
      </div>
    `
  ).join('');

  const skillHtml = SKILL_CATEGORIES.map(
    (cat) => `
      <div class="fact-box">
        <div class="fact-label">${cat.label}</div>
        <div style="font-size:0.82rem;color:var(--light-blue);margin-top:0.35rem;line-height:1.55;">${cat.items.join(' · ')}</div>
      </div>
    `
  ).join('');

  return `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;">
      <div>
        <div class="marker-row" style="margin-bottom:0.45rem;">
          <span class="marker-reticle marker-reticle--mint"></span>
          <span class="section-eyebrow">CLASSIC 2D SCANNABLE OVERVIEW · ${PROFILE.status}</span>
        </div>
        <h2 class="section-heading">${PROFILE.name}</h2>
        <p class="t-mono" style="font-size:0.66rem;color:var(--ui-blue);">${PROFILE.tagline}</p>
      </div>
      <div class="btn-row" style="margin-top:0;">
        <a class="btn-action btn-action--primary btn-action--sm" href="${PROFILE.resumeUrl}" target="_blank" rel="noopener noreferrer">Download Resume ↗</a>
        <a class="btn-action btn-action--sm" href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a class="btn-action btn-action--sm" href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </div>

    <div class="bm-card" style="margin-top:1.25rem;display:grid;grid-template-columns:130px 1fr;gap:1.25rem;align-items:center;">
      <img src="${PROFILE.profileImage}" alt="${PROFILE.profileAlt}" style="width:130px;height:130px;object-fit:cover;border:1px solid var(--ui-blue);"/>
      <div>
        <p style="font-size:0.9rem;line-height:1.6;color:rgba(229,250,255,0.9);">${PROFILE.heroBio}</p>
        <p style="font-size:0.82rem;color:var(--ui-blue);margin-top:0.5rem;">${PROFILE.degree} · ${PROFILE.institution} · ${PROFILE.gpa} · ${PROFILE.location}</p>
      </div>
    </div>

    <h3 class="t-title" style="font-size:1.5rem;margin:1.75rem 0 0.85rem;color:var(--ui-blue);">Projects &amp; Live Demos (4)</h3>
    <div class="two-col-grid" style="margin-top:0;">${projectCards}</div>

    <h3 class="t-title" style="font-size:1.5rem;margin:1.75rem 0 0.85rem;color:var(--ui-blue);">Experience &amp; Leadership</h3>
    <div class="two-col-grid" style="margin-top:0;">
      ${EXPERIENCES.map(
        (e) => `
          <div class="bm-card">
            <div class="t-mono" style="font-size:0.56rem;color:var(--mint);">${e.duration} · ${e.location}</div>
            <h4 class="t-title" style="font-size:1.2rem;margin-top:0.25rem;">${e.organization} — ${e.role} (${e.type})</h4>
            <ul class="exp-bullets">${e.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
          </div>
        `
      ).join('')}
      ${LEADERSHIP.map(
        (l) => `
          <div class="bm-card">
            <div class="t-mono" style="font-size:0.56rem;color:var(--yellow);">${l.duration} · ${l.location}</div>
            <h4 class="t-title" style="font-size:1.2rem;margin-top:0.25rem;">${l.organization} — ${l.role}</h4>
            <p style="font-size:0.86rem;line-height:1.55;margin-top:0.55rem;color:rgba(229,250,255,0.88);">${l.description}</p>
          </div>
        `
      ).join('')}
    </div>

    <h3 class="t-title" style="font-size:1.5rem;margin:1.75rem 0 0.85rem;color:var(--ui-blue);">Skills Toolkit</h3>
    <div class="facts-grid" style="margin-top:0;">${skillHtml}</div>

    <h3 class="t-title" style="font-size:1.5rem;margin:1.75rem 0 0.85rem;color:var(--ui-blue);">Education, Research &amp; Achievements</h3>
    <div class="three-col-grid" style="margin-top:0;">
      ${EDUCATION.map(
        (ed) => `
          <div class="bm-card">
            <div class="t-mono" style="font-size:0.56rem;color:var(--ui-blue);">${ed.duration}</div>
            <h4 class="t-title" style="font-size:1.1rem;margin-top:0.2rem;">${ed.institution}</h4>
            <div class="t-title" style="font-size:1.45rem;color:var(--mint);margin:0.25rem 0;">${ed.stat}</div>
            <p style="font-size:0.8rem;color:rgba(229,250,255,0.82);">${ed.degree}</p>
          </div>
        `
      ).join('')}
    </div>
    <div class="bm-card" style="margin-top:1rem;">
      <div class="t-mono" style="font-size:0.58rem;color:var(--yellow);">${RESEARCH.statusBadge} · ${RESEARCH.venueBadge}</div>
      <h4 class="t-title" style="font-size:1.25rem;margin-top:0.3rem;">${RESEARCH.title}</h4>
      <p style="font-size:0.86rem;margin-top:0.45rem;color:rgba(229,250,255,0.86);">${RESEARCH.description}</p>
    </div>
    <div class="three-col-grid" style="margin-top:1rem;">
      ${ACHIEVEMENTS.map(
        (a) => `
          <div class="bm-card">
            <div class="t-mono" style="font-size:0.56rem;color:var(--mint);">${a.placement} · ${a.date}</div>
            <h4 class="t-title" style="font-size:1.1rem;margin-top:0.25rem;">${a.title}</h4>
            <p style="font-size:0.8rem;margin-top:0.35rem;color:rgba(229,250,255,0.82);">${a.description}</p>
          </div>
        `
      ).join('')}
    </div>

    <div class="bm-card" style="margin-top:1.25rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
      <div>
        <div class="t-mono" style="font-size:0.58rem;color:var(--ui-blue);">DIRECT CONTACT</div>
        <div style="font-size:0.9rem;margin-top:0.3rem;">${PROFILE.email} · ${PROFILE.phone} · ${PROFILE.location}</div>
      </div>
      <a class="btn-action btn-action--primary btn-action--sm" href="mailto:${PROFILE.email}">Send Email ↗</a>
    </div>
  `;
}
