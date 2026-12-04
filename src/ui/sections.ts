import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  RESEARCH,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import { buildInteractiveDemoHTML } from './modals';

export function renderJourneySections(): string {
  const [pMulberry, pFederated, pChurn, pDocChat] = PROJECTS;

  return `
    <main class="journey-stage" id="journey-stage" aria-label="Interactive Underwater Portfolio Journey">

      <!-- SECTION 01: SURFACE HORIZON / HERO -->
      <section class="journey-section" data-section="1" aria-label="Surface Horizon">
        <div class="section-inner section-inner--narrow">
          <div class="marker-row" style="justify-content:center;">
            <span class="marker-reticle marker-reticle--mint"></span>
            <span class="section-eyebrow">${PROFILE.eyebrow} · ${PROFILE.status} · ${PROFILE.location}</span>
          </div>

          <h1 class="hero-display-line1" style="margin:0;">SEEMA SULTANA</h1>
          <div class="hero-display-line2" style="font-size:clamp(2.4rem,6vw,6.2rem);">ENGINEER &amp; AI BUILDER</div>

          <p class="t-mono" style="margin-top:1.15rem;font-size:0.74rem;color:var(--ui-blue);">
            ${PROFILE.tagline}
          </p>

          <p class="section-body" style="max-width:46rem;">
            ${PROFILE.heroBio}
          </p>

          <div class="btn-row" style="justify-content:center;">
            <button class="btn-action btn-action--primary" data-goto-section="4" type="button">Explore Projects (4)</button>
            <button class="btn-action btn-action--mint" data-goto-section="8" type="button">Live Demo Console</button>
            <a class="btn-action" href="${PROFILE.resumeUrl}" target="_blank" rel="noopener noreferrer">Download Resume ↗</a>
          </div>
        </div>
      </section>

      <!-- SECTION 02: CENTRAL STATEMENT (EXACT BLUE MARINE ?section=2 FORMAT) -->
      <section class="journey-section" data-section="2" aria-label="Engineering Vision">
        <div class="section-inner section-inner--narrow">
          <div class="marker-row" style="justify-content:center;">
            <span class="marker-reticle"></span>
            <span class="section-eyebrow">SECTION 02 · ABOUT &amp; MISSION · DEPTH 5M</span>
          </div>

          <h2 class="section-statement">
            Building technology that is <strong>practical, intelligent, and impactful</strong> — from
            <strong>full-stack applications</strong> to <strong>privacy-preserving AI</strong> and
            <strong>distributed architectures</strong>.
          </h2>

          <p class="section-body">
            ${PROFILE.aboutParagraph}
          </p>

          <div class="btn-row" style="justify-content:center;">
            <button class="btn-action btn-action--primary" data-goto-section="3" type="button">Explorer Profile</button>
            <button class="btn-action" data-goto-section="4" type="button">Jump to Projects</button>
          </div>
        </div>
      </section>

      <!-- SECTION 03: ABOUT THE EXPLORER + REAL PORTRAIT CUTOUT CARD -->
      <section class="journey-section" data-section="3" aria-label="About The Explorer">
        <div class="section-inner">
          <div class="split-grid">
            <div>
              <div class="marker-row">
                <span class="marker-reticle marker-reticle--yellow"></span>
                <span class="section-eyebrow">03 · ABOUT THE EXPLORER</span>
              </div>

              <h2 class="section-heading">${PROFILE.aboutHeadline}</h2>

              <div class="facts-grid">
                <div class="fact-box">
                  <div class="fact-label">EDUCATION</div>
                  <div class="fact-value">${PROFILE.degree}</div>
                </div>
                <div class="fact-box">
                  <div class="fact-label">CURRENT INSTITUTION</div>
                  <div class="fact-value">${PROFILE.institution}</div>
                </div>
                <div class="fact-box">
                  <div class="fact-label">PRIMARY INTERESTS</div>
                  <div class="fact-value">${PROFILE.primaryInterests}</div>
                </div>
                <div class="fact-box">
                  <div class="fact-label">LOCATION &amp; STANDING</div>
                  <div class="fact-value">${PROFILE.location} · ${PROFILE.gpa}</div>
                </div>
              </div>

              <p class="t-mono" style="margin-top:1.25rem;font-size:0.6rem;color:var(--ui-blue);">ENGINEERING PHILOSOPHY</p>
              <ul class="philosophy-list">
                ${PROFILE.philosophy.map((item) => `<li>${item}</li>`).join('')}
              </ul>

              <div class="btn-row">
                <a class="btn-action btn-action--primary btn-action--sm" href="${PROFILE.resumeUrl}" target="_blank" rel="noopener noreferrer">Download Resume ↗</a>
                <a class="btn-action btn-action--sm" href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a class="btn-action btn-action--sm" href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              </div>
            </div>

            <div class="bm-card bm-card--photo" data-open-overview-card>
              <div class="photo-frame photo-frame--portrait">
                <img src="${PROFILE.profileImage}" alt="${PROFILE.profileAlt}" />
                <span class="photo-overlay-badge photo-overlay-badge--mint">${PROFILE.status}</span>
              </div>
              <div class="photo-caption-bar">
                <span class="photo-caption-text">Seema Sultana · B.E. Computer Science</span>
                <span class="photo-caption-cta">${PROFILE.gpa}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 04: PROJECT 01 — MULBERRY SHADES (BLUE MARINE SECTION 4 FORMAT + LIVE DEMO) -->
      <section class="journey-section" data-section="4" aria-label="Project 01 Mulberry Shades">
        <div class="section-inner">
          <div class="split-grid">
            <div>
              <div class="marker-row">
                <span class="marker-reticle marker-reticle--mint"></span>
                <span class="section-eyebrow">PROJECT ${pMulberry.number} / 04 · ${pMulberry.tags.join(' · ')}</span>
              </div>

              <h2 class="section-heading">${pMulberry.title}</h2>
              <p class="section-body">${pMulberry.summary}</p>
              <p class="section-body" style="margin-top:0.65rem;font-size:0.9rem;color:rgba(229,250,255,0.75);">
                ${pMulberry.solution}
              </p>

              <div class="tag-row">
                ${pMulberry.techStack.map((t) => `<span class="tech-chip tech-chip--accent">${t}</span>`).join('')}
              </div>

              <div class="btn-row">
                <button class="btn-action btn-action--primary" data-open-spotlight="${pMulberry.id}" data-spotlight-mode="overview" type="button">
                  Project Info
                </button>
                <button class="btn-action btn-action--mint" data-open-spotlight="${pMulberry.id}" data-spotlight-mode="demo" type="button">
                  Interactive Live Preview
                </button>
                <a class="btn-action btn-action--sm" href="${pMulberry.liveDemoUrl}" target="_blank" rel="noopener noreferrer">
                  View Live Demo ↗
                </a>
              </div>
            </div>

            <div class="bm-card bm-card--photo" data-open-spotlight="${pMulberry.id}" data-spotlight-mode="demo">
              <div class="photo-frame">
                <img src="${pMulberry.image}" alt="${pMulberry.imageAlt}" />
                <span class="photo-overlay-badge photo-overlay-badge--mint">● ${pMulberry.badge}</span>
              </div>
              <div class="photo-caption-bar">
                <span class="photo-caption-text">${pMulberry.imageCaption}</span>
                <span class="photo-caption-cta">Launch Live Demo →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 05: PROJECT 02 — FEDERATED IoT IDS (WITH BLUE MARINE THREAT STATE TOGGLE!) -->
      <section class="journey-section" data-section="5" aria-label="Project 02 Federated IoT IDS">
        <div class="section-inner">
          <div class="split-grid split-grid--reverse">
            <div class="bm-card bm-card--photo" data-open-spotlight="${pFederated.id}" data-spotlight-mode="demo">
              <div class="photo-frame">
                <img src="${pFederated.image}" alt="${pFederated.imageAlt}" />
                <span class="photo-overlay-badge" id="iot-status-badge">DP SHIELD ACTIVE</span>
              </div>
              <div class="photo-caption-bar">
                <span class="photo-caption-text">${pFederated.imageCaption}</span>
                <span class="photo-caption-cta">Run DP Simulator →</span>
              </div>
            </div>

            <div>
              <div class="marker-row">
                <span class="marker-reticle" id="iot-reticle"></span>
                <span class="section-eyebrow">PROJECT ${pFederated.number} / 04 · ${pFederated.tags.join(' · ')}</span>
              </div>

              <h2 class="section-heading">${pFederated.title}</h2>
              <p class="section-body">${pFederated.solution}</p>

              <div class="tag-row">
                ${pFederated.techStack.map((t) => `<span class="tech-chip">${t}</span>`).join('')}
              </div>

              <div class="btn-row">
                <button id="btn-threat-toggle" class="btn-action btn-action--threat btn-action--sm" type="button">
                  Simulate Unprotected IoT Intrusion
                </button>
                <button class="btn-action btn-action--primary btn-action--sm" data-open-spotlight="${pFederated.id}" data-spotlight-mode="overview" type="button">
                  Project Info
                </button>
                <button class="btn-action btn-action--mint btn-action--sm" data-open-spotlight="${pFederated.id}" data-spotlight-mode="demo" type="button">
                  Live DP Demo
                </button>
                <a class="btn-action btn-action--sm" href="${pFederated.githubUrl}" target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 06: PROJECT 03 — CUSTOMER CHURN EXPLAINABLE ML (BLUE MARINE SECTION 6 DRAG SLIDER MECHANIC) -->
      <section class="journey-section" data-section="6" aria-label="Project 03 Customer Churn Prediction">
        <div class="section-inner">
          <div class="split-grid">
            <div>
              <div class="marker-row">
                <span class="marker-reticle marker-reticle--yellow"></span>
                <span class="section-eyebrow">PROJECT ${pChurn.number} / 04 · EXPLAINABLE AI &amp; SHAP SLIDER</span>
              </div>

              <h2 class="section-heading">${pChurn.title}</h2>
              <p class="section-body" id="churn-narrative">
                ${pChurn.solution}
              </p>

              <!-- Interactive Drag Slider echoing Blue Marine Section 6 -->
              <div class="slider-panel">
                <div class="slider-header">
                  <span class="t-mono" style="font-size:0.58rem;color:var(--ui-blue);">
                    DRAG TO APPLY SHAP RETENTION STRATEGY
                  </span>
                  <span class="slider-metric" id="churn-risk-display">68% RISK</span>
                </div>
                <input id="churn-slider" class="bm-range" type="range" min="12" max="78" value="68" />
                <div class="shap-bars" id="section-shap-bars"></div>
              </div>

              <div class="btn-row">
                <button class="btn-action btn-action--primary btn-action--sm" data-open-spotlight="${pChurn.id}" data-spotlight-mode="overview" type="button">
                  Project Info
                </button>
                <button class="btn-action btn-action--mint btn-action--sm" data-open-spotlight="${pChurn.id}" data-spotlight-mode="demo" type="button">
                  Open SHAP Explorer
                </button>
                <a class="btn-action btn-action--sm" href="${pChurn.githubUrl}" target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </div>
            </div>

            <div class="bm-card bm-card--photo" data-open-spotlight="${pChurn.id}" data-spotlight-mode="demo">
              <div class="photo-frame">
                <img src="${pChurn.image}" alt="${pChurn.imageAlt}" />
                <span class="photo-overlay-badge">SHAP · XGBOOST · STREAMLIT</span>
              </div>
              <div class="photo-caption-bar">
                <span class="photo-caption-text">${pChurn.imageCaption}</span>
                <span class="photo-caption-cta">Inspect Features →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 07: PROJECT 04 — DOC-CHAT-AI CITATION-FIRST DOCUMENT Q&A -->
      <section class="journey-section" data-section="7" aria-label="Project 04 DOC-CHAT-AI">
        <div class="section-inner">
          <div class="split-grid split-grid--reverse">
            <div class="bm-card bm-card--photo" data-open-spotlight="${pDocChat.id}" data-spotlight-mode="demo">
              <div class="photo-frame">
                <img src="${pDocChat.image}" alt="${pDocChat.imageAlt}" />
                <span class="photo-overlay-badge photo-overlay-badge--mint">ZERO LLM ARITHMETIC</span>
              </div>
              <div class="photo-caption-bar">
                <span class="photo-caption-text">${pDocChat.imageCaption}</span>
                <span class="photo-caption-cta">Test Citation Engine →</span>
              </div>
            </div>

            <div>
              <div class="marker-row">
                <span class="marker-reticle marker-reticle--mint"></span>
                <span class="section-eyebrow">PROJECT ${pDocChat.number} / 04 · ${pDocChat.tags.join(' · ')}</span>
              </div>

              <h2 class="section-heading">${pDocChat.title}</h2>
              <p class="section-body">${pDocChat.summary}</p>
              <p class="section-body" style="margin-top:0.65rem;font-size:0.9rem;color:rgba(229,250,255,0.78);">
                ${pDocChat.solution}
              </p>

              <div class="tag-row">
                ${pDocChat.techStack.map((t) => `<span class="tech-chip tech-chip--accent">${t}</span>`).join('')}
              </div>

              <div class="btn-row">
                <button class="btn-action btn-action--primary btn-action--sm" data-open-spotlight="${pDocChat.id}" data-spotlight-mode="overview" type="button">
                  Project Info
                </button>
                <button class="btn-action btn-action--mint btn-action--sm" data-open-spotlight="${pDocChat.id}" data-spotlight-mode="demo" type="button">
                  Interactive Q&amp;A Demo
                </button>
                <a class="btn-action btn-action--sm" href="${pDocChat.githubUrl}" target="_blank" rel="noopener noreferrer">
                  View GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 08: INTERACTIVE LIVE DEMO CONSOLE FOR ALL 4 PROJECTS -->
      <section class="journey-section" data-section="8" aria-label="Live Demo Console">
        <div class="section-inner">
          <div class="marker-row">
            <span class="marker-reticle marker-reticle--mint"></span>
            <span class="section-eyebrow">08 · INTERACTIVE STATION · ALL 4 PROJECT LIVE DEMOS</span>
          </div>
          <h2 class="section-heading">Explore Live Deployments &amp; Interactive Pipelines</h2>

          <div class="demo-hub-grid">
            <div class="demo-tabs" role="tablist" aria-label="Select project live demo">
              ${PROJECTS.map(
                (p, idx) => `
                  <button class="demo-tab-btn ${idx === 0 ? 'is-active' : ''}" data-hub-project="${p.id}" type="button" role="tab">
                    <div class="demo-tab-num">PROJECT ${p.number}</div>
                    <div class="demo-tab-name">${p.shortTitle}</div>
                    <div class="demo-tab-badge">${p.liveDemoUrl ? '● LIVE ON VERCEL' : '● INTERACTIVE SIM'}</div>
                  </button>
                `
              ).join('')}
            </div>

            <div class="bm-card demo-viewport" id="demo-hub-viewport">
              ${buildInteractiveDemoHTML(pMulberry)}
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 09: UNDERWATER SKILLS LAB (INTERACTIVE CATEGORY FILTER) -->
      <section class="journey-section" data-section="9" aria-label="Underwater Skills Lab">
        <div class="section-inner">
          <div class="marker-row">
            <span class="marker-reticle"></span>
            <span class="section-eyebrow">09 · UNDERWATER LAB · TECHNOLOGIES I WORK WITH</span>
          </div>

          <h2 class="section-heading">Full-Stack, AI/ML &amp; Cloud Toolkit</h2>
          <p class="section-body">
            A growing toolkit built through academic learning, internships, projects, hackathons, and continuous exploration. Filter a pod to illuminate its telemetry nodes.
          </p>

          <div class="skills-filter-bar" id="skills-filter-bar">
            <button class="filter-pill is-active" data-skill-filter="all" type="button">All Pods (8)</button>
            ${SKILL_CATEGORIES.map(
              (cat) => `<button class="filter-pill" data-skill-filter="${cat.id}" type="button">${cat.label}</button>`
            ).join('')}
          </div>

          <div class="skills-pod-grid" id="skills-pod-grid">
            ${SKILL_CATEGORIES.map(
              (cat) => `
                <article class="skill-pod" data-skill-pod="${cat.id}">
                  <div class="skill-pod-head">
                    <h3 class="skill-pod-title">${cat.label}</h3>
                    <span class="skill-pod-tag">${cat.depthTag}</span>
                  </div>
                  <div class="skill-node-list">
                    ${cat.items.map((item) => `<span class="skill-node">${item}</span>`).join('')}
                  </div>
                </article>
              `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- SECTION 10: EXPERIENCE (BLUE MARINE TELEMETRY SPECIMEN CARDS) -->
      <section class="journey-section" data-section="10" aria-label="Industry Experience">
        <div class="section-inner">
          <div class="marker-row">
            <span class="marker-reticle marker-reticle--mint"></span>
            <span class="section-eyebrow">10 · EXPERIENCE · LEARNING BY BUILDING AND CONTRIBUTING</span>
          </div>

          <h2 class="section-heading">Cloud Architecture &amp; Data Science Experience</h2>

          <div class="two-col-grid">
            ${EXPERIENCES.map(
              (exp, idx) => `
                <article class="bm-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                    <span class="specimen-status ${idx === 1 ? 'specimen-status--cyan' : ''}">Status: ${exp.status}</span>
                    <span class="t-mono" style="font-size:0.56rem;color:rgba(229,250,255,0.68);">${exp.duration}</span>
                  </div>
                  <h3 class="t-title" style="font-size:1.55rem;color:var(--white);margin-top:0.55rem;">${exp.organization}</h3>
                  <p class="t-mono" style="font-size:0.64rem;color:var(--ui-blue);margin-top:0.15rem;">
                    ${exp.role} (${exp.type}) · ${exp.location}
                  </p>
                  <ul class="exp-bullets">
                    ${exp.bullets.map((b) => `<li>${b}</li>`).join('')}
                  </ul>
                  <div class="tag-row">
                    ${exp.tags.map((t) => `<span class="tech-chip">${t}</span>`).join('')}
                  </div>
                </article>
              `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- SECTION 11: LEADERSHIP & COMMUNITY CURRENTS -->
      <section class="journey-section" data-section="11" aria-label="Community Leadership">
        <div class="section-inner">
          <div class="marker-row">
            <span class="marker-reticle marker-reticle--yellow"></span>
            <span class="section-eyebrow">11 · LEADERSHIP · BUILDING COMMUNITIES THROUGH TECHNOLOGY</span>
          </div>

          <h2 class="section-heading">Technical Communities &amp; Operations Leadership</h2>
          <p class="section-body">
            Empowering student developers across Bengaluru through AWS workshops, IEEE initiatives, and collaborative technical events.
          </p>

          <div class="two-col-grid">
            ${LEADERSHIP.map(
              (lead) => `
                <article class="bm-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                    <span class="specimen-status specimen-status--yellow">${lead.category}</span>
                    <span class="t-mono" style="font-size:0.56rem;color:rgba(229,250,255,0.68);">${lead.duration}</span>
                  </div>
                  <h3 class="t-title" style="font-size:1.5rem;color:var(--white);margin-top:0.65rem;">${lead.organization}</h3>
                  <p class="t-mono" style="font-size:0.66rem;color:var(--ui-blue);margin-top:0.2rem;">
                    ${lead.role} · ${lead.location}
                  </p>
                  <p class="section-body" style="margin-top:0.85rem;font-size:0.94rem;">
                    ${lead.description}
                  </p>
                </article>
              `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- SECTION 12: EDUCATION OBSERVATORY -->
      <section class="journey-section" data-section="12" aria-label="Education Observatory">
        <div class="section-inner">
          <div class="marker-row">
            <span class="marker-reticle"></span>
            <span class="section-eyebrow">12 · THE OBSERVATORY · ACADEMIC FOUNDATION</span>
          </div>

          <h2 class="section-heading">Education &amp; Academic Standing</h2>

          <div class="three-col-grid">
            ${EDUCATION.map(
              (ed, idx) => `
                <article class="bm-card">
                  <span class="t-mono" style="font-size:0.56rem;color:var(--ui-blue);">
                    0${idx + 1} · ${ed.duration}
                  </span>
                  <h3 class="t-title" style="font-size:1.35rem;color:var(--white);margin-top:0.45rem;line-height:1.12;">
                    ${ed.institution}
                  </h3>
                  <div class="edu-stat">${ed.stat}</div>
                  <p class="t-mono" style="font-size:0.58rem;color:var(--mint);margin-bottom:0.65rem;">
                    ${ed.degree}
                  </p>
                  <p style="font-size:0.84rem;line-height:1.55;color:rgba(229,250,255,0.84);">
                    ${ed.description}
                  </p>
                </article>
              `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- SECTION 13: RESEARCH & PUBLICATIONS -->
      <section class="journey-section" data-section="13" aria-label="Research and Publications">
        <div class="section-inner section-inner--narrow">
          <div class="marker-row" style="justify-content:center;">
            <span class="marker-reticle marker-reticle--yellow"></span>
            <span class="section-eyebrow">13 · ${RESEARCH.eyebrow}</span>
          </div>

          <div class="tag-row" style="justify-content:center;margin-top:0;margin-bottom:1.15rem;">
            <span class="tech-chip tech-chip--yellow">${RESEARCH.statusBadge}</span>
            <span class="tech-chip tech-chip--mint">${RESEARCH.venueBadge}</span>
          </div>

          <h2 class="section-statement" style="font-size:clamp(1.6rem,2.75vw,2.7rem);">
            <strong>${RESEARCH.title}</strong>
          </h2>

          <p class="section-body">${RESEARCH.description}</p>

          <div class="tag-row" style="justify-content:center;margin-top:1.35rem;">
            ${RESEARCH.stack.map((t) => `<span class="tech-chip tech-chip--accent">${t}</span>`).join('')}
          </div>

          <div class="btn-row" style="justify-content:center;">
            <button class="btn-action btn-action--primary btn-action--sm" data-open-spotlight="federated-iot" data-spotlight-mode="demo" type="button">
              Inspect Federated IoT Implementation
            </button>
          </div>
        </div>
      </section>

      <!-- SECTION 14: ACHIEVEMENTS & BLUE MARINE INTERACTIVE QUIZ -->
      <section class="journey-section" data-section="14" aria-label="Achievements and Milestones">
        <div class="section-inner">
          <div class="marker-row">
            <span class="marker-reticle marker-reticle--mint"></span>
            <span class="section-eyebrow">14 · THE LIVING REEF · MILESTONES ALONG THE JOURNEY</span>
          </div>

          <h2 class="section-heading">Hackathons &amp; Recognition</h2>

          <div class="three-col-grid">
            ${ACHIEVEMENTS.map(
              (a) => `
                <article class="bm-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                    <span class="specimen-status ${a.accent === 'yellow' ? 'specimen-status--yellow' : a.accent === 'cyan' ? 'specimen-status--cyan' : ''}">
                      ${a.placement}
                    </span>
                    <span class="t-mono" style="font-size:0.56rem;color:rgba(229,250,255,0.68);">${a.date}</span>
                  </div>
                  <h3 class="t-title" style="font-size:1.35rem;color:var(--white);margin-top:0.65rem;line-height:1.15;">
                    ${a.title}
                  </h3>
                  <p class="t-mono" style="font-size:0.54rem;color:var(--ui-blue);margin-top:0.3rem;">${a.category}</p>
                  <p style="font-size:0.84rem;line-height:1.55;margin-top:0.65rem;color:rgba(229,250,255,0.85);">
                    ${a.description}
                  </p>
                </article>
              `
            ).join('')}
          </div>

          <!-- Blue Marine Section 14 style 3-button telemetry quiz -->
          <div class="quiz-bar" id="portfolio-quiz">
            <div>
              <div class="t-mono" style="font-size:0.58rem;color:var(--yellow);">TELEMETRY CHECK · SECTION 14 QUIZ</div>
              <div style="font-size:0.94rem;color:var(--white);margin-top:0.2rem;">
                How does DOC-CHAT-AI prevent LLM arithmetic hallucinations on financial PDFs?
              </div>
              <div id="quiz-feedback" class="t-mono" style="font-size:0.58rem;color:var(--mint);margin-top:0.35rem;min-height:0.9rem;"></div>
            </div>
            <div class="quiz-options">
              <button class="quiz-btn" data-quiz-choice="wrong" type="button">Regex Guessing</button>
              <button class="quiz-btn" data-quiz-choice="correct" type="button">Deterministic Pandas Engine</button>
              <button class="quiz-btn" data-quiz-choice="wrong" type="button">Zero-Shot Prompting</button>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 15: END FRAME — CONTACT, TRANSMISSION FORM & ANGLED SIDE PORTALS -->
      <section class="journey-section" data-section="15" aria-label="Connect and Contact">
        <div class="section-inner" style="max-width:78rem;">
          <div class="end-frame-layout">
            <!-- Left Angled 3D Portal (Blue Marine .js-end-nav-left) -->
            <button class="side-portal side-portal--left" data-goto-section="1" type="button">
              <span class="marker-reticle"></span>
              <span class="t-mono" style="font-size:0.54rem;color:var(--ui-blue);">RETURN TO</span>
              <span class="t-title" style="font-size:1.1rem;color:var(--white);">SURFACE HORIZON</span>
            </button>

            <!-- Center Finale Cards -->
            <div>
              <div style="text-align:center;">
                <div class="marker-row" style="justify-content:center;margin-bottom:0.5rem;">
                  <span class="marker-reticle marker-reticle--mint"></span>
                  <span class="section-eyebrow">15 · LET'S CONNECT FROM THE DEEP</span>
                </div>
                <h2 class="section-heading" style="margin-bottom:0.45rem;">${PROFILE.contactHeadline}</h2>
                <p class="section-body" style="margin:0 auto;font-size:0.94rem;">${PROFILE.contactIntro}</p>
              </div>

              <div class="contact-grid">
                <div class="bm-card">
                  <div class="t-mono" style="font-size:0.6rem;color:var(--ui-blue);">DIRECT TELEMETRY</div>
                  <p style="font-size:0.82rem;color:rgba(229,250,255,0.78);margin-top:0.35rem;">
                    ${PROFILE.contactResponseNote}
                  </p>
                  <div class="contact-list">
                    <a class="contact-item" href="mailto:${PROFILE.email}">
                      <span class="fact-label">EMAIL</span>
                      <span style="font-size:0.85rem;color:var(--white);">${PROFILE.email}</span>
                    </a>
                    <a class="contact-item" href="tel:${PROFILE.phone}">
                      <span class="fact-label">PHONE</span>
                      <span style="font-size:0.85rem;color:var(--white);">${PROFILE.phone}</span>
                    </a>
                    <a class="contact-item" href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer">
                      <span class="fact-label">GITHUB</span>
                      <span style="font-size:0.85rem;color:var(--ui-blue);">${PROFILE.githubDisplay} ↗</span>
                    </a>
                    <a class="contact-item" href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer">
                      <span class="fact-label">LINKEDIN</span>
                      <span style="font-size:0.85rem;color:var(--ui-blue);">${PROFILE.linkedinDisplay} ↗</span>
                    </a>
                  </div>
                  <div class="btn-row" style="margin-top:0.9rem;">
                    <a class="btn-action btn-action--primary btn-action--sm" href="${PROFILE.resumeUrl}" target="_blank" rel="noopener noreferrer">
                      Download Resume ↗
                    </a>
                  </div>
                </div>

                <div class="bm-card">
                  <div class="t-mono" style="font-size:0.6rem;color:var(--mint);margin-bottom:0.75rem;">SEND TRANSMISSION</div>
                  <form id="contact-form" class="contact-form">
                    <input class="form-input" name="name" type="text" placeholder="Your Name" required />
                    <input class="form-input" name="email" type="email" placeholder="Your Email" required />
                    <input class="form-input full" name="subject" type="text" placeholder="Subject / Collaboration Inquiry" required />
                    <textarea class="form-input full" name="message" rows="3" placeholder="Write your message here..." required></textarea>
                    <div class="full" style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
                      <button class="btn-action btn-action--mint btn-action--sm" type="submit">Send Message</button>
                      <span class="t-mono" style="font-size:0.52rem;color:rgba(229,250,255,0.6);">© 2026 SEEMA SULTANA</span>
                    </div>
                    <div id="contact-form-status" class="form-status"></div>
                  </form>
                </div>
              </div>
            </div>

            <!-- Right Angled 3D Portal (Blue Marine .js-end-nav-right) -->
            <button class="side-portal side-portal--right" data-goto-section="4" type="button">
              <span class="marker-reticle marker-reticle--mint"></span>
              <span class="t-mono" style="font-size:0.54rem;color:var(--mint);">EXPLORE</span>
              <span class="t-title" style="font-size:1.1rem;color:var(--white);">PROJECTS &amp; DEMOS</span>
            </button>
          </div>
        </div>
      </section>

    </main>
  `;
}
