/* ==========================================================================
   HirePath — Complete SPA Controller
   Modules: Dashboard | Job Portal | Preparation Hub | Companies | DSA Sheet
   ========================================================================== */
(function () {
  'use strict';

  const ui = {
    route: 'dashboard',
    // Jobs state
    jobTab: 'all', // all | saved | applied
    jobQuery: '',
    jobType: 'all',
    jobMode: 'all',
    // Prep state
    prepCat: 'aptitude', // aptitude | dsa | technical | hr
    prepView: 'notes', // notes | practice
    activeNoteId: null,
    quizDiff: 'all',
    // Companies state
    compCat: 'all',
    compQuery: '',
    // DSA state
    dsaQuery: '',
    dsaTopic: 'all',
    dsaDiff: 'all',
    dsaStatus: 'all', // all | solved | unsolved | starred
    dsaCompany: 'all',
    // Drawer state
    activeCodeLang: 'python',
    revealedHints: {}
  };

  // Helper: Escape HTML
  const esc = (s) => String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Helper: Toast Notification
  function toast(msg, type = '') {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `${type === 'success' ? window.icon('check') : ''}${esc(msg)}`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  // Helper: Mini Syntax Highlighter (safe escaped tokens)
  function highlightCode(raw, lang = 'python') {
    let text = esc(raw);
    const tokens = [];
    const stash = (cls, match) => {
      const id = `___TOK_${tokens.length}___`;
      tokens.push(`<span class="${cls}">${match}</span>`);
      return id;
    };
    if (lang === 'python') {
      text = text.replace(/#.*$/gm, m => stash('tok-com', m));
    } else if (lang === 'sql') {
      text = text.replace(/--.*$/gm, m => stash('tok-com', m));
    } else {
      text = text.replace(/\/\/.*$/gm, m => stash('tok-com', m));
    }
    text = text.replace(/('(?:\\.|[^'])*'|&quot;(?:\\.|(?!&quot;).)*&quot;)/g, m => stash('tok-str', m));
    const kwRegex = lang === 'sql'
      ? /\b(SELECT|FROM|WHERE|GROUP BY|HAVING|AS|AND|OR|JOIN|LEFT|RIGHT|ON|ORDER BY|DESC|ASC|LIMIT|MAX|MIN|COUNT|AVG|SUM)\b/gi
      : /\b(def|class|return|if|elif|else|for|while|in|not|and|or|is|import|from|True|False|None|nonlocal|continue|break|public|private|protected|final|static|void|int|long|boolean|char|String|new|null|true|false|vector|unordered_map|unordered_set|stack|queue|priority_queue|auto|const|struct|list|pair|string|bool)\b/g;
    text = text.replace(kwRegex, m => stash('tok-kw', m));
    text = text.replace(/\b(\d+)\b/g, m => stash('tok-num', m));
    text = text.replace(/___TOK_(\d+)___/g, (_, i) => tokens[Number(i)]);
    return text;
  }

  // Helper: SVG Progress Ring
  function progressRing(pct, size = 88, stroke = 8, color = '#4f46e5', track = 'var(--bg-subtle)', sub = 'READY', textColor = 'var(--text)') {
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (Math.min(100, Math.max(0, pct)) / 100) * c;
    return `
      <div class="ring-wrap" style="width:${size}px;height:${size}px">
        <svg width="${size}" height="${size}" style="transform:rotate(-90deg)">
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/>
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}"
                  stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}"
                  style="transition:stroke-dashoffset 0.5s ease"/>
        </svg>
        <div class="ring-label">
          <span class="ring-value" style="color:${textColor};font-size:${Math.round(size * 0.22)}px">${pct}%</span>
          ${sub ? `<span class="ring-sub" style="color:${textColor};opacity:0.75">${esc(sub)}</span>` : ''}
        </div>
      </div>`;
  }

  // Update Header Icons & Readiness Pill
  function hydrateChrome() {
    document.getElementById('brandMark').innerHTML = window.ICONS.logo;
    document.getElementById('mobileBrandMark').innerHTML = window.ICONS.logo;
    document.getElementById('mobileMenuBtn').innerHTML = window.ICONS.menu;
    document.getElementById('mobileNavClose').innerHTML = window.ICONS.x;
    document.querySelectorAll('[data-icon]').forEach(el => {
      el.innerHTML = window.ICONS[el.dataset.icon] || '';
    });
    updateThemeIcon();
    updateNavProgress();
  }

  function updateThemeIcon() {
    const t = Store.get().theme;
    document.documentElement.setAttribute('data-theme', t);
    document.getElementById('themeToggle').innerHTML = t === 'dark' ? window.ICONS.sun : window.ICONS.moon;
  }

  function updateNavProgress() {
    const stats = Store.getReadinessStats();
    const el = document.getElementById('navProgressText');
    if (el) el.textContent = `${stats.overall}% Ready`;
  }

  // Drawer / Modal / Cmd Controls
  function openDrawer(headerHtml, bodyHtml, footerHtml = '') {
    document.getElementById('drawerHeader').innerHTML = headerHtml;
    document.getElementById('drawerBody').innerHTML = bodyHtml;
    const footer = document.getElementById('drawerFooter');
    footer.innerHTML = footerHtml;
    footer.style.display = footerHtml ? 'flex' : 'none';
    document.getElementById('drawer').classList.add('open');
    document.getElementById('drawerBackdrop').classList.add('open');
    document.getElementById('drawerBody').scrollTop = 0;
  }
  function closeDrawer() {
    document.getElementById('drawer').classList.remove('open');
    document.getElementById('drawerBackdrop').classList.remove('open');
  }

  function openModal(headerHtml, bodyHtml, footerHtml = '') {
    document.getElementById('modalHeader').innerHTML = headerHtml;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    document.getElementById('modalFooter').innerHTML = footerHtml;
    document.getElementById('modal').classList.add('open');
    document.getElementById('modalBackdrop').classList.add('open');
  }
  function closeModal() {
    document.getElementById('modal').classList.remove('open');
    document.getElementById('modalBackdrop').classList.remove('open');
  }

  function openCmd() {
    document.getElementById('cmdDialog').classList.add('open');
    document.getElementById('cmdBackdrop').classList.add('open');
    const inp = document.getElementById('cmdInput');
    inp.value = '';
    renderCmdResults('');
    setTimeout(() => inp.focus(), 50);
  }
  function closeCmd() {
    document.getElementById('cmdDialog').classList.remove('open');
    document.getElementById('cmdBackdrop').classList.remove('open');
  }

  function renderCmdResults(q) {
    const query = q.trim().toLowerCase();
    const box = document.getElementById('cmdResults');
    const groups = [];

    const jobs = JOBS_DATA.filter(j => !query || `${j.title} ${j.company} ${j.skills.join(' ')} ${j.location}`.toLowerCase().includes(query)).slice(0, query ? 5 : 3);
    if (jobs.length) groups.push({ label: 'Jobs', items: jobs.map(j => ({ title: j.title, sub: `${j.company} • ${j.location} • ${j.salary}`, badge: j.mode, action: `openJob('${j.id}')` })) });

    const dsa = DSA_TOPICS.flatMap(t => t.problems.map(p => ({ ...p, topicTitle: t.title })))
      .filter(p => !query || `${p.title} ${p.pattern} ${p.topicTitle} ${p.companies.join(' ')}`.toLowerCase().includes(query)).slice(0, query ? 6 : 3);
    if (dsa.length) groups.push({ label: 'DSA Sheet Problems', items: dsa.map(p => ({ title: p.title, sub: `${p.topicTitle} • ${p.pattern}`, badge: p.difficulty, action: `openDsa('${p.id}')` })) });

    const comps = COMPANIES_DATA.filter(c => !query || `${c.name} ${c.fullName} ${c.category}`.toLowerCase().includes(query)).slice(0, query ? 5 : 3);
    if (comps.length) groups.push({ label: 'Companies Hiring Process', items: comps.map(c => ({ title: c.fullName, sub: `${c.category} • ${c.package}`, badge: c.hiringStatus, action: `openComp('${c.id}')` })) });

    const notes = [];
    Object.entries(PREP_DATA).forEach(([cat, data]) => {
      (data.notes || []).forEach(n => {
        if (!query || `${n.title} ${data.label}`.toLowerCase().includes(query)) {
          notes.push({ title: n.title, sub: `${data.label} Notes • ${n.readTime}`, badge: 'Note', action: `openNote('${cat}','${n.id}')` });
        }
      });
    });
    if (notes.length) groups.push({ label: 'Preparation Notes', items: notes.slice(0, query ? 5 : 3) });

    if (!groups.length) {
      box.innerHTML = `<div style="padding:28px;text-align:center" class="muted">No matches for "<strong>${esc(q)}</strong>". Try "Amazon", "DP", "SQL", or "React".</div>`;
      return;
    }

    box.innerHTML = groups.map(g => `
      <div class="cmd-group-label">${g.label}</div>
      ${g.items.map(it => `
        <button class="cmd-item" data-cmd="${esc(it.action)}">
          <div>
            <div class="cmd-item-title">${esc(it.title)}</div>
            <div class="cmd-item-sub">${esc(it.sub)}</div>
          </div>
          <span class="badge badge-neutral">${esc(it.badge)}</span>
        </button>
      `).join('')}
    `).join('');

    box.querySelectorAll('.cmd-item').forEach(btn => {
      btn.addEventListener('click', () => {
        closeCmd();
        const act = btn.dataset.cmd;
        let m;
        if ((m = act.match(/^openJob\('(.+)'\)$/))) { navigate('jobs'); openJobDrawer(m[1]); }
        else if ((m = act.match(/^openDsa\('(.+)'\)$/))) { navigate('dsa'); openDsaDrawer(m[1]); }
        else if ((m = act.match(/^openComp\('(.+)'\)$/))) { navigate('companies'); openCompanyDrawer(m[1]); }
        else if ((m = act.match(/^openNote\('(.+)','(.+)'\)$/))) {
          ui.prepCat = m[1]; ui.prepView = 'notes'; ui.activeNoteId = m[2];
          navigate('prep');
        }
      });
    });
  }

  // Router
  function navigate(route) {
    const valid = ['dashboard', 'jobs', 'prep', 'companies', 'dsa'];
    ui.route = valid.includes(route) ? route : 'dashboard';
    window.location.hash = `#${ui.route}`;
    document.querySelectorAll('[data-route]').forEach(el => {
      if (el.classList.contains('nav-link')) el.classList.toggle('active', el.dataset.route === ui.route);
    });
    document.getElementById('mobileNav').classList.remove('open');
    document.getElementById('mobileNavBackdrop').classList.remove('open');
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function render() {
    const main = document.getElementById('mainContent');
    updateNavProgress();
    if (ui.route === 'dashboard') renderDashboard(main);
    else if (ui.route === 'jobs') renderJobs(main);
    else if (ui.route === 'prep') renderPrep(main);
    else if (ui.route === 'companies') renderCompanies(main);
    else if (ui.route === 'dsa') renderDsa(main);
  }

  // =========================================================================
  // 1. OVERVIEW DASHBOARD
  // =========================================================================
  function renderDashboard(el) {
    const s = Store.getReadinessStats();
    const state = Store.get();
    const appliedCount = Object.keys(state.appliedJobs).length;
    const featuredJobs = JOBS_DATA.slice(0, 3);
    const featuredCompanies = COMPANIES_DATA.slice(0, 4);
    const nextDsa = DSA_TOPICS.flatMap(t => t.problems.map(p => ({ ...p, topic: t.title })))
      .filter(p => !Store.isDsaSolved(p.id)).slice(0, 4);

    el.innerHTML = `
      <div class="fade-in">
        <section class="hero">
          <div>
            <span class="hero-badge">${window.icon('sparkles')} Complete Placement Workspace</span>
            <h1>Land your dream tech role with structured prep.</h1>
            <p>Discover curated jobs, master Aptitude, DSA, Technical &amp; HR notes with interactive quizzes, decode top company hiring patterns, and track every problem on your topic-wise DSA sheet.</p>
            <div class="hero-actions">
              <button class="btn btn-white btn-lg" data-go="dsa">${window.icon('code')} Open DSA Sheet</button>
              <button class="btn btn-glass btn-lg" data-go="jobs">${window.icon('briefcase')} Browse Jobs</button>
              <button class="btn btn-glass btn-lg" data-go="companies">${window.icon('building')} Hiring Guides</button>
            </div>
          </div>
          <div class="hero-stats-card">
            <div class="hero-stat-row">
              ${progressRing(s.overall, 92, 8, '#34d399', 'rgba(255,255,255,0.16)', 'READY', '#ffffff')}
              <div class="hero-stat-meta">
                <h3>Placement Readiness</h3>
                <p>Weighted across DSA sheet (40%), Prep notes (25%), Practice quizzes (25%) &amp; HR scenarios (10%).</p>
              </div>
            </div>
            <div class="hero-mini-grid">
              <div class="hero-mini"><strong>${s.dsaSolved}/${s.dsaTotal}</strong><span>DSA Solved</span></div>
              <div class="hero-mini"><strong>${s.quizCorrect}/${s.quizTotal}</strong><span>Quiz Right</span></div>
              <div class="hero-mini"><strong>${appliedCount}</strong><span>Applied</span></div>
            </div>
          </div>
        </section>

        <section class="grid-4 mb-6">
          <div class="card kpi-card">
            <div class="kpi-icon indigo">${window.icon('briefcase')}</div>
            <div>
              <div class="kpi-val">${JOBS_DATA.length}</div>
              <div class="kpi-label">Active Job Openings</div>
              <div class="kpi-hint">${state.savedJobs.length} saved • ${appliedCount} applied</div>
            </div>
          </div>
          <div class="card kpi-card">
            <div class="kpi-icon emerald">${window.icon('code')}</div>
            <div>
              <div class="kpi-val">${s.dsaPct}%</div>
              <div class="kpi-label">DSA Sheet Mastery</div>
              <div class="kpi-hint">${s.dsaSolved} of ${s.dsaTotal} problems solved</div>
            </div>
          </div>
          <div class="card kpi-card">
            <div class="kpi-icon sky">${window.icon('book')}</div>
            <div>
              <div class="kpi-val">${s.notesRead}/${s.notesTotal}</div>
              <div class="kpi-label">Notes Completed</div>
              <div class="kpi-hint">Aptitude, DSA, Tech &amp; HR</div>
            </div>
          </div>
          <div class="card kpi-card">
            <div class="kpi-icon amber">${window.icon('building')}</div>
            <div>
              <div class="kpi-val">${COMPANIES_DATA.length}</div>
              <div class="kpi-label">Company Guides</div>
              <div class="kpi-hint">Pattern, syllabus &amp; eligibility</div>
            </div>
          </div>
        </section>

        <section class="mb-6">
          <div class="section-head">
            <h2>Preparation Pillars</h2>
            <button class="btn btn-ghost btn-sm" data-go="prep">Open Prep Hub ${window.icon('arrowRight')}</button>
          </div>
          <div class="grid-4">
            ${Object.entries(PREP_DATA).map(([key, cat]) => {
              const read = cat.notes.filter(n => Store.isNoteRead(n.id)).length;
              const pct = cat.notes.length ? Math.round((read / cat.notes.length) * 100) : 0;
              return `
                <div class="card card-interactive pillar-card" data-open-prep="${key}">
                  <div class="pillar-top">
                    <div class="kpi-icon ${key === 'aptitude' ? 'amber' : key === 'dsa' ? 'indigo' : key === 'technical' ? 'sky' : 'emerald'}">${window.icon(cat.icon)}</div>
                    <span class="badge badge-neutral">${read}/${cat.notes.length} notes</span>
                  </div>
                  <h3>${esc(cat.label)}</h3>
                  <p>${esc(cat.desc)}</p>
                  <div class="progress-track mt-1"><div class="progress-fill" style="width:${pct}%"></div></div>
                </div>`;
            }).join('')}
          </div>
        </section>

        <section class="grid-2 mb-6">
          <div class="card">
            <div class="section-head">
              <h2>Next Up on DSA Sheet</h2>
              <button class="btn btn-ghost btn-sm" data-go="dsa">Full Sheet ${window.icon('arrowRight')}</button>
            </div>
            ${nextDsa.length ? nextDsa.map(p => `
              <div class="flex items-center justify-between gap-2" style="padding:11px 0;border-bottom:1px solid var(--border)">
                <div style="min-width:0">
                  <button class="prob-title-btn" data-open-dsa="${p.id}">${esc(p.title)}</button>
                  <div class="xs muted mt-1">${esc(p.topic)} • ${esc(p.pattern)}</div>
                </div>
                <span class="badge badge-${p.difficulty.toLowerCase()}">${p.difficulty}</span>
              </div>
            `).join('') : `<p class="muted small">Awesome work — you solved every single problem on the sheet!</p>`}
          </div>

          <div class="card">
            <div class="section-head">
              <h2>Featured Jobs</h2>
              <button class="btn btn-ghost btn-sm" data-go="jobs">View All ${window.icon('arrowRight')}</button>
            </div>
            ${featuredJobs.map(j => `
              <div class="flex items-center justify-between gap-3" style="padding:11px 0;border-bottom:1px solid var(--border);cursor:pointer" data-open-job="${j.id}">
                <div class="flex items-center gap-3" style="min-width:0">
                  <div class="company-avatar sm" style="background:${j.color}">${esc(j.initials)}</div>
                  <div style="min-width:0">
                    <div class="bold small" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(j.title)}</div>
                    <div class="xs muted">${esc(j.company)} • ${esc(j.location)}</div>
                  </div>
                </div>
                <span class="badge badge-info">${esc(j.salary)}</span>
              </div>
            `).join('')}
          </div>
        </section>

        <section>
          <div class="section-head">
            <h2>Popular Company Hiring Guides</h2>
            <button class="btn btn-ghost btn-sm" data-go="companies">Explore All ${window.icon('arrowRight')}</button>
          </div>
          <div class="grid-4">
            ${featuredCompanies.map(c => `
              <div class="card card-interactive company-card" data-open-comp="${c.id}">
                <div class="flex items-center gap-3">
                  <div class="company-avatar sm" style="background:${c.color}">${esc(c.initials)}</div>
                  <div>
                    <div class="bold">${esc(c.name)}</div>
                    <div class="xs muted">${esc(c.category)} • ${c.rounds.length} Rounds</div>
                  </div>
                </div>
                <div class="xs bold" style="color:var(--primary)">${esc(c.package)}</div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;

    el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => navigate(b.dataset.go)));
    el.querySelectorAll('[data-open-prep]').forEach(b => b.addEventListener('click', () => {
      ui.prepCat = b.dataset.openPrep; ui.prepView = 'notes'; ui.activeNoteId = null; navigate('prep');
    }));
    el.querySelectorAll('[data-open-dsa]').forEach(b => b.addEventListener('click', () => openDsaDrawer(b.dataset.openDsa)));
    el.querySelectorAll('[data-open-job]').forEach(b => b.addEventListener('click', () => openJobDrawer(b.dataset.openJob)));
    el.querySelectorAll('[data-open-comp]').forEach(b => b.addEventListener('click', () => openCompanyDrawer(b.dataset.openComp)));
  }

  // =========================================================================
  // 2. JOB PORTAL
  // =========================================================================
  function renderJobs(el) {
    const state = Store.get();
    const appliedIds = Object.keys(state.appliedJobs);
    const filtered = JOBS_DATA.filter(j => {
      if (ui.jobTab === 'saved' && !Store.isJobSaved(j.id)) return false;
      if (ui.jobTab === 'applied' && !Store.isJobApplied(j.id)) return false;
      if (ui.jobType !== 'all' && j.type !== ui.jobType) return false;
      if (ui.jobMode !== 'all' && j.mode !== ui.jobMode) return false;
      if (ui.jobQuery) {
        const hay = `${j.title} ${j.company} ${j.location} ${j.skills.join(' ')}`.toLowerCase();
        if (!hay.includes(ui.jobQuery.toLowerCase())) return false;
      }
      return true;
    });

    el.innerHTML = `
      <div class="fade-in">
        <div class="page-head">
          <div>
            <div class="page-eyebrow">${window.icon('briefcase')} Job Portal</div>
            <h1 class="page-title">Explore Curated Tech Jobs &amp; Internships</h1>
            <p class="page-sub">Filter by work mode and role type, bookmark opportunities, submit applications, and track your status effortlessly.</p>
          </div>
          <div class="tabs">
            <button class="tab-btn ${ui.jobTab === 'all' ? 'active' : ''}" data-jtab="all">All Jobs <span class="tab-count">${JOBS_DATA.length}</span></button>
            <button class="tab-btn ${ui.jobTab === 'saved' ? 'active' : ''}" data-jtab="saved">Saved <span class="tab-count">${state.savedJobs.length}</span></button>
            <button class="tab-btn ${ui.jobTab === 'applied' ? 'active' : ''}" data-jtab="applied">My Applications <span class="tab-count">${appliedIds.length}</span></button>
          </div>
        </div>

        ${ui.jobTab !== 'applied' ? `
          <div class="filter-bar">
            <div class="search-field">
              ${window.icon('search')}
              <input class="input" id="jobSearchInput" type="text" placeholder="Search role, company, skill, city..." value="${esc(ui.jobQuery)}" />
            </div>
            <select class="select" id="jobTypeSel">
              <option value="all" ${ui.jobType === 'all' ? 'selected' : ''}>All Types</option>
              <option value="Full-Time" ${ui.jobType === 'Full-Time' ? 'selected' : ''}>Full-Time</option>
              <option value="Internship" ${ui.jobType === 'Internship' ? 'selected' : ''}>Internship</option>
            </select>
            <select class="select" id="jobModeSel">
              <option value="all" ${ui.jobMode === 'all' ? 'selected' : ''}>All Work Modes</option>
              <option value="Remote" ${ui.jobMode === 'Remote' ? 'selected' : ''}>Remote</option>
              <option value="Hybrid" ${ui.jobMode === 'Hybrid' ? 'selected' : ''}>Hybrid</option>
              <option value="Onsite" ${ui.jobMode === 'Onsite' ? 'selected' : ''}>Onsite</option>
            </select>
            ${(ui.jobQuery || ui.jobType !== 'all' || ui.jobMode !== 'all') ? `<button class="btn btn-ghost btn-sm" id="clearJobFilters">Reset</button>` : ''}
          </div>
        ` : ''}

        ${ui.jobTab === 'applied' ? renderApplicationsTable(appliedIds) : (
          filtered.length ? `
            <div class="grid-2">
              ${filtered.map(j => {
                const saved = Store.isJobSaved(j.id);
                const applied = Store.isJobApplied(j.id);
                return `
                  <article class="card card-interactive job-card" data-open-job="${j.id}">
                    <div class="job-card-head">
                      <div class="flex items-center gap-3" style="min-width:0">
                        <div class="company-avatar" style="background:${j.color}">${esc(j.initials)}</div>
                        <div style="min-width:0">
                          <div class="job-title">${esc(j.title)}</div>
                          <div class="small secondary bold">${esc(j.company)}</div>
                        </div>
                      </div>
                      <button class="bookmark-btn ${saved ? 'saved' : ''}" data-save-job="${j.id}" title="${saved ? 'Remove bookmark' : 'Save job'}">
                        ${saved ? window.icon('bookmarkFill') : window.icon('bookmark')}
                      </button>
                    </div>
                    <div class="job-meta">
                      <span>${window.icon('mapPin')} ${esc(j.location)}</span>
                      <span class="badge badge-${j.mode === 'Remote' ? 'success' : j.mode === 'Hybrid' ? 'info' : 'neutral'}">${esc(j.mode)}</span>
                      <span class="badge badge-primary">${esc(j.type)}</span>
                      ${j.urgent ? `<span class="badge badge-warning">Hiring Fast</span>` : ''}
                    </div>
                    <p class="small secondary">${esc(j.summary)}</p>
                    <div class="job-skills">
                      ${j.skills.slice(0, 5).map(sk => `<span class="co-tag">${esc(sk)}</span>`).join('')}
                    </div>
                    <div class="job-footer">
                      <div>
                        <div class="job-salary">${esc(j.salary)}</div>
                        <div class="xs muted">${esc(j.experience)} • ${esc(j.posted)}</div>
                      </div>
                      <div class="flex items-center gap-2">
                        ${applied
                          ? `<span class="badge badge-success">${window.icon('check')} ${esc(state.appliedJobs[j.id].status)}</span>`
                          : `<button class="btn btn-primary btn-sm" data-apply-job="${j.id}">Apply Now</button>`}
                      </div>
                    </div>
                  </article>`;
              }).join('')}
            </div>
          ` : `
            <div class="empty-state">
              ${window.icon('briefcase')}
              <h3>No matching jobs found</h3>
              <p>Try widening your filters or switching back to All Jobs.</p>
              <button class="btn btn-secondary btn-sm mt-3" id="emptyResetJobs">Show All Jobs</button>
            </div>
          `
        )}
      </div>
    `;

    el.querySelectorAll('[data-jtab]').forEach(b => b.addEventListener('click', () => { ui.jobTab = b.dataset.jtab; renderJobs(el); }));
    const sInp = document.getElementById('jobSearchInput');
    if (sInp) sInp.addEventListener('input', e => {
      ui.jobQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderJobs(el);
      const next = document.getElementById('jobSearchInput');
      if (next) { next.focus(); next.setSelectionRange(pos, pos); }
    });
    const tSel = document.getElementById('jobTypeSel');
    if (tSel) tSel.addEventListener('change', e => { ui.jobType = e.target.value; renderJobs(el); });
    const mSel = document.getElementById('jobModeSel');
    if (mSel) mSel.addEventListener('change', e => { ui.jobMode = e.target.value; renderJobs(el); });
    const clr = document.getElementById('clearJobFilters') || document.getElementById('emptyResetJobs');
    if (clr) clr.addEventListener('click', () => { ui.jobQuery = ''; ui.jobType = 'all'; ui.jobMode = 'all'; ui.jobTab = 'all'; renderJobs(el); });

    el.querySelectorAll('[data-save-job]').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      const added = Store.toggleSavedJob(b.dataset.saveJob);
      toast(added ? 'Job saved to bookmarks' : 'Removed from saved jobs');
      renderJobs(el);
    }));
    el.querySelectorAll('[data-apply-job]').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      openApplyModal(b.dataset.applyJob);
    }));
    el.querySelectorAll('[data-open-job]').forEach(card => card.addEventListener('click', () => openJobDrawer(card.dataset.openJob)));
    el.querySelectorAll('[data-app-status]').forEach(sel => sel.addEventListener('change', e => {
      Store.updateApplicationStatus(sel.dataset.appStatus, e.target.value);
      toast('Application status updated', 'success');
      renderJobs(el);
    }));
    el.querySelectorAll('[data-withdraw]').forEach(b => b.addEventListener('click', () => {
      Store.withdrawApplication(b.dataset.withdraw);
      toast('Application withdrawn');
      renderJobs(el);
    }));
  }

  function renderApplicationsTable(ids) {
    if (!ids.length) {
      return `<div class="empty-state">${window.icon('note')}<h3>No applications yet</h3><p>Apply to jobs from the portal to track interview stages in one place.</p><button class="btn btn-primary btn-sm mt-3" id="emptyResetJobs">Browse Jobs</button></div>`;
    }
    const apps = Store.get().appliedJobs;
    const statuses = ['Applied', 'OA Completed', 'Interview Scheduled', 'Offer Received', 'Rejected'];
    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Role &amp; Company</th><th>Salary</th><th>Applied On</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            ${ids.map(id => {
              const j = JOBS_DATA.find(x => x.id === id);
              if (!j) return '';
              const a = apps[id];
              return `
                <tr>
                  <td>
                    <div class="flex items-center gap-3">
                      <div class="company-avatar sm" style="background:${j.color}">${esc(j.initials)}</div>
                      <div>
                        <button class="prob-title-btn" data-open-job="${j.id}">${esc(j.title)}</button>
                        <div class="xs muted">${esc(j.company)} • ${esc(j.location)}</div>
                      </div>
                    </div>
                  </td>
                  <td class="bold small">${esc(j.salary)}</td>
                  <td class="small muted">${esc(a.appliedAt)}</td>
                  <td>
                    <select class="select" style="height:32px;font-size:12.5px" data-app-status="${j.id}">
                      ${statuses.map(st => `<option value="${st}" ${a.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </td>
                  <td><button class="btn btn-danger btn-sm" data-withdraw="${j.id}">Withdraw</button></td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>`;
  }

  function openJobDrawer(jobId) {
    const j = JOBS_DATA.find(x => x.id === jobId);
    if (!j) return;
    const saved = Store.isJobSaved(j.id);
    const applied = Store.isJobApplied(j.id);
    const compGuide = COMPANIES_DATA.find(c => c.name.toLowerCase() === j.company.toLowerCase());

    openDrawer(
      `<div class="flex items-center gap-3">
        <div class="company-avatar lg" style="background:${j.color}">${esc(j.initials)}</div>
        <div>
          <h2 style="font-size:20px">${esc(j.title)}</h2>
          <div class="small secondary bold mt-1">${esc(j.company)} • ${esc(j.location)} • ${esc(j.mode)}</div>
        </div>
      </div>
      <button class="icon-btn" id="drawerCloseBtn">${window.ICONS.x}</button>`,
      `<div class="flex wrap gap-2 mb-4">
        <span class="badge badge-primary">${esc(j.type)}</span>
        <span class="badge badge-success">${esc(j.salary)}</span>
        <span class="badge badge-neutral">${esc(j.experience)}</span>
        <span class="badge badge-neutral">${j.applicants} applicants</span>
      </div>
      <div class="note-section">
        <h3>Overview</h3>
        <p>${esc(j.summary)}</p>
      </div>
      <div class="note-section">
        <h3>Key Responsibilities</h3>
        <ul class="note-list">${j.responsibilities.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      </div>
      <div class="note-section">
        <h3>Requirements</h3>
        <ul class="note-list">${j.requirements.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      </div>
      <div class="note-section">
        <h3>Skills &amp; Tech Stack</h3>
        <div class="flex wrap gap-2 mt-2">${j.skills.map(s => `<span class="badge badge-info">${esc(s)}</span>`).join('')}</div>
      </div>
      <div class="note-section">
        <h3>Perks &amp; Benefits</h3>
        <div class="flex wrap gap-2 mt-2">${j.perks.map(p => `<span class="badge badge-neutral">${esc(p)}</span>`).join('')}</div>
      </div>
      ${compGuide ? `
        <div class="note-callout tip">
          <div class="callout-title">Prepare for ${esc(compGuide.name)}</div>
          <p class="small">We have a full ${esc(compGuide.name)} Hiring Process Guide with exam pattern, syllabus &amp; eligibility checker.</p>
          <button class="btn btn-success btn-sm mt-2" id="jumpCompanyGuide">Open ${esc(compGuide.name)} Hiring Guide ${window.icon('arrowRight')}</button>
        </div>` : ''}`,
      `<button class="btn btn-secondary" id="drawerSaveJob">${saved ? window.icon('bookmarkFill') + ' Saved' : window.icon('bookmark') + ' Save Job'}</button>
       ${applied
         ? `<span class="badge badge-success" style="padding:8px 14px;font-size:13px">${window.icon('check')} Applied (${esc(Store.get().appliedJobs[j.id].status)})</span>`
         : `<button class="btn btn-primary" id="drawerApplyJob">Apply Now ${window.icon('arrowRight')}</button>`}`
    );

    document.getElementById('drawerCloseBtn').onclick = closeDrawer;
    document.getElementById('drawerSaveJob').onclick = () => {
      const added = Store.toggleSavedJob(j.id);
      toast(added ? 'Saved to bookmarks' : 'Removed from bookmarks');
      openJobDrawer(j.id);
      if (ui.route === 'jobs') render();
    };
    const appBtn = document.getElementById('drawerApplyJob');
    if (appBtn) appBtn.onclick = () => openApplyModal(j.id);
    const jumpBtn = document.getElementById('jumpCompanyGuide');
    if (jumpBtn) jumpBtn.onclick = () => { navigate('companies'); openCompanyDrawer(compGuide.id); };
  }

  function openApplyModal(jobId) {
    const j = JOBS_DATA.find(x => x.id === jobId);
    if (!j) return;
    openModal(
      `<h3>Apply for ${esc(j.title)}</h3><button class="icon-btn" id="modalCloseBtn">${window.ICONS.x}</button>`,
      `<p class="small muted mb-4">${esc(j.company)} • ${esc(j.location)} • ${esc(j.salary)}</p>
       <form id="applyForm" class="form-grid">
         <div class="form-group"><label>Full Name *</label><input class="input" name="fullName" required placeholder="e.g. Aarav Sharma" /></div>
         <div class="form-group"><label>Email Address *</label><input class="input" name="email" type="email" required placeholder="aarav@example.com" /></div>
         <div class="form-group"><label>Phone Number *</label><input class="input" name="phone" required placeholder="+91 98765 43210" /></div>
         <div class="form-group"><label>Resume / Portfolio Link *</label><input class="input" name="resume" required placeholder="https://drive.google.com/..." /></div>
         <div class="form-group full"><label>Why are you a great fit? (Optional)</label><textarea class="textarea" name="note" rows="3" placeholder="Briefly highlight relevant projects or DSA achievements..."></textarea></div>
       </form>`,
      `<button class="btn btn-secondary" id="modalCancelBtn">Cancel</button>
       <button class="btn btn-primary" id="submitApplyBtn">Submit Application</button>`
    );
    document.getElementById('modalCloseBtn').onclick = closeModal;
    document.getElementById('modalCancelBtn').onclick = closeModal;
    document.getElementById('submitApplyBtn').onclick = () => {
      const form = document.getElementById('applyForm');
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      Store.applyJob(j.id, Object.fromEntries(fd.entries()));
      closeModal();
      toast(`Applied to ${j.company} successfully!`, 'success');
      if (document.getElementById('drawer').classList.contains('open')) openJobDrawer(j.id);
      render();
    };
  }

  // =========================================================================
  // 3. PREPARATION HUB (Aptitude, DSA, Technical, HR)
  // =========================================================================
  function renderPrep(el) {
    const cat = PREP_DATA[ui.prepCat] || PREP_DATA.aptitude;
    if (!ui.activeNoteId || !cat.notes.some(n => n.id === ui.activeNoteId)) {
      ui.activeNoteId = cat.notes[0]?.id;
    }

    el.innerHTML = `
      <div class="fade-in">
        <div class="page-head">
          <div>
            <div class="page-eyebrow">${window.icon('book')} Preparation Hub</div>
            <h1 class="page-title">Notes &amp; Practice Problems</h1>
            <p class="page-sub">Structured cheat sheets, formulas, code templates, and interactive practice problems across all four placement pillars.</p>
          </div>
          ${ui.prepCat === 'dsa' ? `<button class="btn btn-soft" data-go-sheet>${window.icon('code')} Open Topic-wise DSA Sheet</button>` : ''}
        </div>

        <div class="prep-controls">
          <div class="tabs">
            ${Object.entries(PREP_DATA).map(([k, v]) => `
              <button class="tab-btn ${ui.prepCat === k ? 'active' : ''}" data-pcat="${k}">
                ${window.icon(v.icon)} ${esc(v.label)}
              </button>
            `).join('')}
          </div>
          <div class="tabs">
            <button class="tab-btn ${ui.prepView === 'notes' ? 'active' : ''}" data-pview="notes">${window.icon('note')} Notes (${cat.notes.length})</button>
            <button class="tab-btn ${ui.prepView === 'practice' ? 'active' : ''}" data-pview="practice">${window.icon('target')} Practice (${ui.prepCat === 'hr' ? cat.scenarios.length : cat.questions.length})</button>
          </div>
        </div>

        ${ui.prepView === 'notes' ? renderPrepNotes(cat) : (ui.prepCat === 'hr' ? renderHrPractice(cat) : renderQuizPractice(cat))}
      </div>
    `;

    const sheetBtn = el.querySelector('[data-go-sheet]');
    if (sheetBtn) sheetBtn.onclick = () => navigate('dsa');
    el.querySelectorAll('[data-pcat]').forEach(b => b.addEventListener('click', () => {
      ui.prepCat = b.dataset.pcat;
      ui.activeNoteId = null;
      ui.quizDiff = 'all';
      renderPrep(el);
    }));
    el.querySelectorAll('[data-pview]').forEach(b => b.addEventListener('click', () => {
      ui.prepView = b.dataset.pview;
      renderPrep(el);
    }));

    bindPrepEvents(el, cat);
  }

  function renderPrepNotes(cat) {
    const idx = cat.notes.findIndex(n => n.id === ui.activeNoteId);
    const note = cat.notes[Math.max(0, idx)];
    const isRead = Store.isNoteRead(note.id);
    const prev = cat.notes[idx - 1];
    const next = cat.notes[idx + 1];

    return `
      <div class="notes-layout">
        <aside class="notes-sidebar">
          <div class="notes-sidebar-title">${esc(cat.label)} Topics</div>
          ${cat.notes.map(n => {
            const done = Store.isNoteRead(n.id);
            return `
              <button class="note-nav-item ${n.id === note.id ? 'active' : ''}" data-note-id="${n.id}">
                <span style="overflow:hidden;text-overflow:ellipsis">${esc(n.title)}</span>
                <span class="note-check-dot ${done ? 'done' : ''}">${window.icon('check')}</span>
              </button>`;
          }).join('')}
        </aside>

        <article class="note-article">
          <div class="note-article-head">
            <div>
              <div class="xs bold" style="color:var(--primary);text-transform:uppercase;letter-spacing:0.05em">${esc(cat.label)} • ${esc(note.readTime)} read</div>
              <h2 class="mt-1">${esc(note.title)}</h2>
            </div>
            <button class="btn ${isRead ? 'btn-success' : 'btn-secondary'} btn-sm" id="toggleReadBtn">
              ${window.icon('check')} ${isRead ? 'Marked Complete' : 'Mark as Read'}
            </button>
          </div>

          ${note.sections.map(sec => `
            <div class="note-section">
              <h3>${esc(sec.heading)}</h3>
              ${sec.body ? `<p>${esc(sec.body)}</p>` : ''}
              ${sec.bullets ? `<ul class="note-list">${sec.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
              ${sec.formulas ? `
                <div class="formula-grid">
                  ${sec.formulas.map(f => `<div class="formula-box"><div class="label">${esc(f.label)}</div><div class="expr">${esc(f.expr)}</div></div>`).join('')}
                </div>` : ''}
              ${sec.table ? `
                <div class="note-table-wrap">
                  <table class="note-table">
                    <thead><tr>${sec.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                    <tbody>${sec.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>` : ''}
              ${sec.code ? `
                <div class="code-block">
                  <div class="code-block-head">
                    <span>${esc(sec.code.label || sec.code.lang)}</span>
                    <button class="copy-btn" data-copy-code="${esc(sec.code.content)}">${window.icon('copy')} Copy</button>
                  </div>
                  <pre><code>${highlightCode(sec.code.content, sec.code.lang)}</code></pre>
                </div>` : ''}
              ${sec.callout ? `
                <div class="note-callout ${esc(sec.callout.type || '')}">
                  <div class="callout-title">${esc(sec.callout.title)}</div>
                  <p class="small">${esc(sec.callout.text)}</p>
                </div>` : ''}
            </div>
          `).join('')}

          <div class="flex items-center justify-between wrap gap-3 mt-6" style="padding-top:16px;border-top:1px solid var(--border)">
            <div>${prev ? `<button class="btn btn-secondary btn-sm" data-note-id="${prev.id}">← ${esc(prev.title)}</button>` : ''}</div>
            <div class="flex gap-2">
              <button class="btn btn-soft btn-sm" data-go-practice>Practice Questions ${window.icon('arrowRight')}</button>
              ${next ? `<button class="btn btn-primary btn-sm" data-note-id="${next.id}">${esc(next.title)} →</button>` : ''}
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function renderQuizPractice(cat) {
    const answers = Store.get().quizAnswers;
    const allQs = cat.questions;
    const filtered = ui.quizDiff === 'all' ? allQs : allQs.filter(q => q.difficulty === ui.quizDiff);
    const attempted = allQs.filter(q => answers[q.id] !== undefined).length;
    const correct = allQs.filter(q => answers[q.id] === q.answer).length;
    const acc = attempted ? Math.round((correct / attempted) * 100) : 0;

    return `
      <div class="quiz-summary">
        <div class="flex wrap items-center gap-4">
          <div><div class="xs muted">Attempted</div><strong style="font-size:18px">${attempted}/${allQs.length}</strong></div>
          <div><div class="xs muted">Correct</div><strong style="font-size:18px;color:var(--success)">${correct}</strong></div>
          <div><div class="xs muted">Accuracy</div><strong style="font-size:18px;color:var(--primary)">${acc}%</strong></div>
        </div>
        <div class="flex wrap items-center gap-2">
          <select class="select" style="height:34px" id="quizDiffSel">
            <option value="all" ${ui.quizDiff === 'all' ? 'selected' : ''}>All Difficulties</option>
            <option value="Easy" ${ui.quizDiff === 'Easy' ? 'selected' : ''}>Easy</option>
            <option value="Medium" ${ui.quizDiff === 'Medium' ? 'selected' : ''}>Medium</option>
          </select>
          <button class="btn btn-secondary btn-sm" id="resetQuizBtn">${window.icon('refresh')} Reset Quiz</button>
        </div>
      </div>

      ${filtered.map((q, idx) => {
        const picked = answers[q.id];
        const done = picked !== undefined;
        return `
          <div class="quiz-card">
            <div class="flex items-center justify-between wrap gap-2">
              <div class="flex items-center gap-2">
                <span class="badge badge-neutral">Q${idx + 1}</span>
                <span class="badge badge-primary">${esc(q.topic)}</span>
                <span class="badge badge-${q.difficulty.toLowerCase()}">${esc(q.difficulty)}</span>
              </div>
              ${done ? (picked === q.answer ? `<span class="badge badge-success">Correct</span>` : `<span class="badge badge-danger">Needs Review</span>`) : ''}
            </div>
            <div class="quiz-q">${esc(q.q)}</div>
            <div class="quiz-options">
              ${q.options.map((opt, oi) => {
                let cls = 'quiz-opt';
                if (done) {
                  if (oi === q.answer) cls += ' correct';
                  else if (oi === picked) cls += ' wrong';
                }
                return `
                  <button class="${cls}" ${done ? 'disabled' : ''} data-q-id="${q.id}" data-opt="${oi}">
                    <span class="opt-key">${String.fromCharCode(65 + oi)}</span>
                    <span>${esc(opt)}</span>
                  </button>`;
              }).join('')}
            </div>
            ${done ? `<div class="quiz-explanation"><strong>Explanation:</strong> ${esc(q.explanation)}</div>` : ''}
          </div>`;
      }).join('')}
    `;
  }

  function renderHrPractice(cat) {
    const doneCnt = cat.scenarios.filter(s => Store.isHrReviewed(s.id)).length;
    return `
      <div class="quiz-summary">
        <div><strong style="font-size:16px">Behavioral Interview Scenarios</strong><div class="small muted">Compare weak vs strong STAR responses and mark each prompt once you’ve rehearsed it aloud.</div></div>
        <span class="badge badge-success">${doneCnt}/${cat.scenarios.length} Rehearsed</span>
      </div>
      ${cat.scenarios.map((sc, i) => {
        const rev = Store.isHrReviewed(sc.id);
        return `
          <div class="hr-card">
            <div class="flex items-center justify-between wrap gap-2">
              <div class="flex items-center gap-2">
                <span class="badge badge-neutral">#${i + 1}</span>
                <span class="badge badge-purple">${esc(sc.tag)}</span>
              </div>
              <button class="btn ${rev ? 'btn-success' : 'btn-secondary'} btn-sm" data-hr-rev="${sc.id}">
                ${window.icon('check')} ${rev ? 'Rehearsed' : 'Mark Rehearsed'}
              </button>
            </div>
            <h3 class="mt-3" style="font-size:17px">${esc(sc.question)}</h3>
            <div class="hr-compare">
              <div class="hr-box weak">
                <h4>Weak Answer (Avoid)</h4>
                <p>${esc(sc.weak)}</p>
              </div>
              <div class="hr-box strong">
                <h4>Strong STAR Answer</h4>
                <p>${esc(sc.strong)}</p>
              </div>
            </div>
            <div class="flex wrap gap-2 mt-3">
              ${sc.keyPoints.map(kp => `<span class="co-tag">✓ ${esc(kp)}</span>`).join('')}
            </div>
          </div>`;
      }).join('')}
    `;
  }

  function bindPrepEvents(el, cat) {
    el.querySelectorAll('[data-note-id]').forEach(b => b.addEventListener('click', () => {
      ui.activeNoteId = b.dataset.noteId; renderPrep(el); window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
    const readBtn = document.getElementById('toggleReadBtn');
    if (readBtn) readBtn.onclick = () => {
      const done = Store.toggleReadNote(ui.activeNoteId);
      toast(done ? 'Note marked as complete!' : 'Unmarked note', done ? 'success' : '');
      renderPrep(el); updateNavProgress();
    };
    const gp = el.querySelector('[data-go-practice]');
    if (gp) gp.onclick = () => { ui.prepView = 'practice'; renderPrep(el); };

    el.querySelectorAll('[data-copy-code]').forEach(b => b.addEventListener('click', () => {
      navigator.clipboard?.writeText(b.dataset.copyCode).then(() => toast('Code copied!', 'success')).catch(() => toast('Copy ready'));
    }));

    el.querySelectorAll('[data-q-id]').forEach(b => b.addEventListener('click', () => {
      Store.setQuizAnswer(b.dataset.qId, Number(b.dataset.opt));
      renderPrep(el); updateNavProgress();
    }));
    const diffSel = document.getElementById('quizDiffSel');
    if (diffSel) diffSel.addEventListener('change', e => { ui.quizDiff = e.target.value; renderPrep(el); });
    const resetBtn = document.getElementById('resetQuizBtn');
    if (resetBtn) resetBtn.onclick = () => {
      Store.clearQuizAnswers(cat.questions.map(q => q.id));
      toast('Quiz reset');
      renderPrep(el); updateNavProgress();
    };
    el.querySelectorAll('[data-hr-rev]').forEach(b => b.addEventListener('click', () => {
      Store.toggleHrReviewed(b.dataset.hrRev);
      renderPrep(el); updateNavProgress();
    }));
  }

  // =========================================================================
  // 4. COMPANIES HIRING PROCESS
  // =========================================================================
  function renderCompanies(el) {
    const filtered = COMPANIES_DATA.filter(c => {
      if (ui.compCat !== 'all' && c.category !== ui.compCat) return false;
      if (ui.compQuery && !`${c.name} ${c.fullName} ${c.roles.join(' ')}`.toLowerCase().includes(ui.compQuery.toLowerCase())) return false;
      return true;
    });

    el.innerHTML = `
      <div class="fade-in">
        <div class="page-head">
          <div>
            <div class="page-eyebrow">${window.icon('building')} Hiring Process Directory</div>
            <h1 class="page-title">Company Exam Patterns, Syllabus &amp; Eligibility</h1>
            <p class="page-sub">Click any company to inspect exact round breakdowns, exam pattern tables, topic syllabus, pro tips, and test your eligibility live.</p>
          </div>
        </div>

        <div class="filter-bar">
          <div class="search-field">
            ${window.icon('search')}
            <input class="input" id="compSearchInput" type="text" placeholder="Search company or role (e.g. TCS, Amazon, SDE)..." value="${esc(ui.compQuery)}" />
          </div>
          <div class="flex wrap gap-2">
            ${['all', 'Product', 'Service', 'Consulting'].map(cat => `
              <button class="chip ${ui.compCat === cat ? 'active' : ''}" data-ccat="${cat}">${cat === 'all' ? 'All Companies' : cat}</button>
            `).join('')}
          </div>
        </div>

        <div class="grid-3">
          ${filtered.map(c => `
            <article class="card card-interactive company-card" data-open-comp="${c.id}">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-3">
                  <div class="company-avatar" style="background:${c.color}">${esc(c.initials)}</div>
                  <div>
                    <h3 style="font-size:17px">${esc(c.name)}</h3>
                    <div class="xs muted">${esc(c.category)} • Batch ${esc(c.batch)}</div>
                  </div>
                </div>
                <span class="badge badge-${c.hiringStatus === 'Actively Hiring' ? 'success' : c.hiringStatus === 'Open' ? 'info' : 'warning'}">${esc(c.hiringStatus)}</span>
              </div>
              <div class="company-stats">
                <div><span class="muted">Package (CTC)</span><strong>${esc(c.package)}</strong></div>
                <div><span class="muted">Selection Rounds</span><strong>${c.rounds.length} Rounds</strong></div>
                <div><span class="muted">Min Score</span><strong>${c.eligibility.minPercent}% / ${c.eligibility.minCgpa} CGPA</strong></div>
                <div><span class="muted">Max Gap</span><strong>${c.eligibility.maxGapYears} Yr(s)</strong></div>
              </div>
              <div class="flex wrap gap-2">
                ${c.roles.map(r => `<span class="co-tag">${esc(r)}</span>`).join('')}
              </div>
              <div class="flex items-center justify-between mt-1" style="padding-top:10px;border-top:1px solid var(--border)">
                <span class="xs muted">${c.examPattern.length} test sections</span>
                <span class="small bold" style="color:var(--primary)">View Process →</span>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;

    const inp = document.getElementById('compSearchInput');
    inp.addEventListener('input', e => {
      ui.compQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderCompanies(el);
      const next = document.getElementById('compSearchInput');
      if (next) { next.focus(); next.setSelectionRange(pos, pos); }
    });
    el.querySelectorAll('[data-ccat]').forEach(b => b.addEventListener('click', () => { ui.compCat = b.dataset.ccat; renderCompanies(el); }));
    el.querySelectorAll('[data-open-comp]').forEach(card => card.addEventListener('click', () => openCompanyDrawer(card.dataset.openComp)));
  }

  function openCompanyDrawer(compId) {
    const c = COMPANIES_DATA.find(x => x.id === compId);
    if (!c) return;
    openDrawer(
      `<div class="flex items-center gap-3">
        <div class="company-avatar lg" style="background:${c.color}">${esc(c.initials)}</div>
        <div>
          <h2 style="font-size:21px">${esc(c.fullName)}</h2>
          <div class="small muted mt-1">${esc(c.category)} • ${esc(c.package)} • Batch ${esc(c.batch)}</div>
        </div>
      </div>
      <button class="icon-btn" id="drawerCloseBtn">${window.ICONS.x}</button>`,
      `
      <div class="eligibility-checker mb-4">
        <div class="flex items-center gap-2 bold small">${window.icon('shield')} Interactive Eligibility Checker</div>
        <div class="eligibility-grid">
          <div class="form-group"><label>Your %</label><input class="input" id="eligPct" type="number" min="0" max="100" value="75" style="height:34px" /></div>
          <div class="form-group"><label>CGPA (10 scale)</label><input class="input" id="eligCgpa" type="number" step="0.1" min="0" max="10" value="7.8" style="height:34px" /></div>
          <div class="form-group"><label>Active Backlogs</label><input class="input" id="eligBack" type="number" min="0" value="0" style="height:34px" /></div>
          <div class="form-group"><label>Gap Years</label><input class="input" id="eligGap" type="number" min="0" value="0" style="height:34px" /></div>
        </div>
        <div id="eligOutput" class="eligibility-result pass"></div>
      </div>

      <div class="note-section">
        <h3>Eligibility Criteria (${esc(c.eligibility.degrees)})</h3>
        <ul class="note-list">${c.eligibility.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
      </div>

      <div class="note-section">
        <h3>Selection Process Rounds</h3>
        <div class="timeline mt-2">
          ${c.rounds.map((r, i) => `
            <div class="timeline-item">
              <div class="timeline-dot">${i + 1}</div>
              <div class="timeline-card">
                <div class="flex items-center justify-between wrap gap-2">
                  <h4>${esc(r.title)}</h4>
                  <span class="badge badge-neutral">${esc(r.duration)}</span>
                </div>
                <p>${esc(r.desc)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="note-section">
        <h3>Exam Pattern</h3>
        <div class="note-table-wrap">
          <table class="note-table">
            <thead><tr><th>Section</th><th>Questions</th><th>Duration</th><th>Difficulty</th><th>Neg. Mark</th></tr></thead>
            <tbody>
              ${c.examPattern.map(ep => `
                <tr>
                  <td class="bold">${esc(ep.section)}</td>
                  <td>${esc(ep.questions)}</td>
                  <td>${esc(ep.duration)}</td>
                  <td><span class="badge badge-${ep.level.toLowerCase().includes('hard') ? 'hard' : ep.level.toLowerCase().includes('med') ? 'medium' : 'easy'}">${esc(ep.level)}</span></td>
                  <td>${esc(ep.negative)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="note-section">
        <h3>Detailed Syllabus</h3>
        <div class="grid-2 mt-2">
          ${Object.entries(c.syllabus).map(([k, arr]) => `
            <div class="formula-box">
              <div class="label" style="color:var(--primary)">${esc(k)}</div>
              <ul class="note-list" style="font-size:12.5px;margin-top:6px;padding-left:16px">
                ${arr.map(x => `<li>${esc(x)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="note-callout tip">
        <div class="callout-title">Pro Preparation Tips</div>
        <ul class="note-list" style="font-size:13px">${c.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
      `,
      `<button class="btn btn-secondary" id="drawerCloseFoot">Close</button>
       <button class="btn btn-primary" id="practiceCompanyDsa">${window.icon('code')} Practice ${esc(c.name)} DSA Topics</button>`
    );

    const checkElig = () => {
      const pct = Number(document.getElementById('eligPct').value || 0);
      const cgpa = Number(document.getElementById('eligCgpa').value || 0);
      const back = Number(document.getElementById('eligBack').value || 0);
      const gap = Number(document.getElementById('eligGap').value || 0);
      const reasons = [];
      if (pct < c.eligibility.minPercent && cgpa < c.eligibility.minCgpa) reasons.push(`Requires ≥ ${c.eligibility.minPercent}% or ${c.eligibility.minCgpa} CGPA`);
      if (back > c.eligibility.maxActiveBacklogs) reasons.push(`Max ${c.eligibility.maxActiveBacklogs} active backlog(s) allowed`);
      if (gap > c.eligibility.maxGapYears) reasons.push(`Max ${c.eligibility.maxGapYears} gap year(s) allowed`);
      const out = document.getElementById('eligOutput');
      if (!reasons.length) {
        out.className = 'eligibility-result pass';
        out.innerHTML = `${window.icon('check')} You meet the core eligibility criteria for ${esc(c.name)}!`;
      } else {
        out.className = 'eligibility-result fail';
        out.innerHTML = `${window.icon('x')} Not eligible yet: ${esc(reasons.join(' • '))}`;
      }
    };
    ['eligPct', 'eligCgpa', 'eligBack', 'eligGap'].forEach(id => document.getElementById(id).addEventListener('input', checkElig));
    checkElig();

    document.getElementById('drawerCloseBtn').onclick = closeDrawer;
    document.getElementById('drawerCloseFoot').onclick = closeDrawer;
    document.getElementById('practiceCompanyDsa').onclick = () => {
      ui.dsaTopic = 'all'; ui.dsaCompany = c.name; ui.dsaQuery = ''; ui.dsaDiff = 'all'; ui.dsaStatus = 'all';
      closeDrawer();
      navigate('dsa');
    };
  }

  // =========================================================================
  // 5. DEDICATED TOPIC-WISE DSA SHEET
  // =========================================================================
  function renderDsa(el) {
    const allProblems = DSA_TOPICS.flatMap(t => t.problems);
    const total = allProblems.length;
    const solvedIds = Store.get().dsaSolved;
    const solvedCnt = solvedIds.length;
    const pct = total ? Math.round((solvedCnt / total) * 100) : 0;

    const diffStats = ['Easy', 'Medium', 'Hard'].map(d => {
      const list = allProblems.filter(p => p.difficulty === d);
      const done = list.filter(p => solvedIds.includes(p.id)).length;
      return { d, done, total: list.length, pct: list.length ? Math.round((done / list.length) * 100) : 0 };
    });

    const allCompanies = Array.from(new Set(allProblems.flatMap(p => p.companies))).sort();
    const expanded = Store.get().expandedTopics;

    const matchProblem = (p) => {
      if (ui.dsaDiff !== 'all' && p.difficulty !== ui.dsaDiff) return false;
      if (ui.dsaStatus === 'solved' && !Store.isDsaSolved(p.id)) return false;
      if (ui.dsaStatus === 'unsolved' && Store.isDsaSolved(p.id)) return false;
      if (ui.dsaStatus === 'starred' && !Store.isDsaStarred(p.id)) return false;
      if (ui.dsaCompany !== 'all' && !p.companies.includes(ui.dsaCompany)) return false;
      if (ui.dsaQuery && !`${p.title} ${p.pattern} ${p.companies.join(' ')}`.toLowerCase().includes(ui.dsaQuery.toLowerCase())) return false;
      return true;
    };

    const visibleTopics = DSA_TOPICS.filter(t => ui.dsaTopic === 'all' || t.id === ui.dsaTopic)
      .map(t => ({ ...t, filteredProblems: t.problems.filter(matchProblem) }))
      .filter(t => t.filteredProblems.length > 0);

    el.innerHTML = `
      <div class="fade-in">
        <div class="page-head">
          <div>
            <div class="page-eyebrow">${window.icon('code')} Dedicated DSA Prep</div>
            <h1 class="page-title">Topic-Wise DSA Mastery Sheet</h1>
            <p class="page-sub">Curated high-yield interview sheet with hints, complexity analysis, Python/Java/C++ solutions, revision stars, and personal notes saved automatically.</p>
          </div>
        </div>

        <section class="dsa-hero">
          ${progressRing(pct, 108, 10, '#059669', 'var(--bg-subtle)', `${solvedCnt}/${total}`)}
          <div>
            <h2 style="font-size:20px">Your DSA Sheet Progress</h2>
            <p class="small muted mt-1">${total - solvedCnt} problems remaining across ${DSA_TOPICS.length} core interview topics • ${Store.get().dsaStarred.length} starred for revision</p>
            <div class="dsa-breakdown">
              ${diffStats.map(ds => `
                <div class="dsa-diff-box">
                  <div class="diff-top">
                    <span style="color:var(--${ds.d === 'Easy' ? 'success' : ds.d === 'Medium' ? 'warning' : 'danger'})">${ds.d}</span>
                    <span>${ds.done}/${ds.total}</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill ${ds.d.toLowerCase()}" style="width:${ds.pct}%"></div></div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="dsa-hero-actions">
            <button class="btn btn-primary" id="pickRandomDsa">${window.icon('shuffle')} Random Unsolved</button>
            <button class="btn btn-secondary btn-sm" id="toggleAllTopics">${expanded.length >= DSA_TOPICS.length / 2 ? 'Collapse All' : 'Expand All'}</button>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm" style="flex:1" id="exportBtn">${window.icon('download')} Export</button>
              <button class="btn btn-secondary btn-sm" style="flex:1" id="importBtn">${window.icon('upload')} Import</button>
            </div>
          </div>
        </section>

        <div class="topic-pills">
          <button class="chip ${ui.dsaTopic === 'all' ? 'active' : ''}" data-dtopic="all">All Topics (${total})</button>
          ${DSA_TOPICS.map(t => {
            const done = t.problems.filter(p => solvedIds.includes(p.id)).length;
            return `<button class="chip ${ui.dsaTopic === t.id ? 'active' : ''}" data-dtopic="${t.id}">${esc(t.title)} (${done}/${t.problems.length})</button>`;
          }).join('')}
        </div>

        <div class="filter-bar">
          <div class="search-field">
            ${window.icon('search')}
            <input class="input" id="dsaSearchInput" type="text" placeholder="Search problem, pattern, or company..." value="${esc(ui.dsaQuery)}" />
          </div>
          <select class="select" id="dsaDiffSel">
            <option value="all" ${ui.dsaDiff === 'all' ? 'selected' : ''}>All Difficulties</option>
            <option value="Easy" ${ui.dsaDiff === 'Easy' ? 'selected' : ''}>Easy</option>
            <option value="Medium" ${ui.dsaDiff === 'Medium' ? 'selected' : ''}>Medium</option>
            <option value="Hard" ${ui.dsaDiff === 'Hard' ? 'selected' : ''}>Hard</option>
          </select>
          <select class="select" id="dsaStatusSel">
            <option value="all" ${ui.dsaStatus === 'all' ? 'selected' : ''}>All Status</option>
            <option value="solved" ${ui.dsaStatus === 'solved' ? 'selected' : ''}>Solved</option>
            <option value="unsolved" ${ui.dsaStatus === 'unsolved' ? 'selected' : ''}>Unsolved</option>
            <option value="starred" ${ui.dsaStatus === 'starred' ? 'selected' : ''}>Revision ★</option>
          </select>
          <select class="select" id="dsaCompSel">
            <option value="all" ${ui.dsaCompany === 'all' ? 'selected' : ''}>All Companies</option>
            ${allCompanies.map(cn => `<option value="${esc(cn)}" ${ui.dsaCompany === cn ? 'selected' : ''}>${esc(cn)}</option>`).join('')}
          </select>
          ${(ui.dsaQuery || ui.dsaTopic !== 'all' || ui.dsaDiff !== 'all' || ui.dsaStatus !== 'all' || ui.dsaCompany !== 'all')
            ? `<button class="btn btn-ghost btn-sm" id="clearDsaFilters">Reset</button>` : ''}
        </div>

        ${visibleTopics.length ? visibleTopics.map(t => {
          const tDone = t.problems.filter(p => solvedIds.includes(p.id)).length;
          const tPct = Math.round((tDone / t.problems.length) * 100);
          const isOpen = expanded.includes(t.id) || Boolean(ui.dsaQuery || ui.dsaCompany !== 'all' || ui.dsaTopic !== 'all' || ui.dsaStatus !== 'all' || ui.dsaDiff !== 'all');
          return `
            <section class="topic-accordion ${isOpen ? 'open' : ''} ${tDone === t.problems.length ? 'all-done' : ''}">
              <button class="topic-head" data-acc="${t.id}">
                <div class="topic-head-left">
                  <span class="topic-chevron">${window.icon('chevronRight')}</span>
                  <div>
                    <div class="topic-title">${esc(t.title)}</div>
                    <div class="topic-desc">${esc(t.desc)}</div>
                  </div>
                </div>
                <div class="topic-head-right">
                  <div class="topic-prog-bar"><div class="progress-track"><div class="progress-fill easy" style="width:${tPct}%"></div></div></div>
                  <div class="topic-count">${tDone}/${t.problems.length}</div>
                </div>
              </button>
              <div class="topic-body">
                <table class="dsa-table">
                  <thead>
                    <tr>
                      <th style="width:52px">Done</th>
                      <th>Problem</th>
                      <th>Pattern</th>
                      <th>Difficulty</th>
                      <th>Companies</th>
                      <th style="width:56px">Rev</th>
                      <th style="width:82px">Guide</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${t.filteredProblems.map(p => {
                      const solved = Store.isDsaSolved(p.id);
                      const starred = Store.isDsaStarred(p.id);
                      const hasNote = Boolean(Store.getDsaNote(p.id));
                      return `
                        <tr class="${solved ? 'row-solved' : ''}">
                          <td>
                            <button class="check-btn ${solved ? 'checked' : ''}" data-solve-dsa="${p.id}" title="Mark solved">
                              ${window.icon('check')}
                            </button>
                          </td>
                          <td>
                            <button class="prob-title-btn" data-open-dsa="${p.id}">${esc(p.title)}</button>
                            ${hasNote ? `<span class="badge badge-info" style="margin-left:6px;padding:1px 6px;font-size:10px">Note</span>` : ''}
                          </td>
                          <td class="small muted">${esc(p.pattern)}</td>
                          <td><span class="badge badge-${p.difficulty.toLowerCase()}">${p.difficulty}</span></td>
                          <td>
                            <div class="company-tags">
                              ${p.companies.slice(0, 3).map(cn => `<span class="co-tag">${esc(cn)}</span>`).join('')}
                            </div>
                          </td>
                          <td>
                            <button class="star-btn ${starred ? 'starred' : ''}" data-star-dsa="${p.id}" title="Bookmark for revision">
                              ${starred ? window.icon('starFill') : window.icon('star')}
                            </button>
                          </td>
                          <td>
                            <button class="btn btn-soft btn-sm" data-open-dsa="${p.id}">View</button>
                          </td>
                        </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </section>`;
        }).join('') : `
          <div class="empty-state">
            ${window.icon('code')}
            <h3>No DSA problems match your filters</h3>
            <p>Reset filters to see all topics and problems.</p>
            <button class="btn btn-secondary btn-sm mt-3" id="clearDsaFilters">Reset Filters</button>
          </div>`}
      </div>
    `;

    // Bind events
    el.querySelectorAll('[data-acc]').forEach(b => b.addEventListener('click', () => {
      Store.toggleExpandedTopic(b.dataset.acc);
      b.closest('.topic-accordion').classList.toggle('open');
    }));
    el.querySelectorAll('[data-dtopic]').forEach(b => b.addEventListener('click', () => { ui.dsaTopic = b.dataset.dtopic; renderDsa(el); }));
    const sInp = document.getElementById('dsaSearchInput');
    sInp.addEventListener('input', e => {
      ui.dsaQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderDsa(el);
      const next = document.getElementById('dsaSearchInput');
      if (next) { next.focus(); next.setSelectionRange(pos, pos); }
    });
    document.getElementById('dsaDiffSel').onchange = e => { ui.dsaDiff = e.target.value; renderDsa(el); };
    document.getElementById('dsaStatusSel').onchange = e => { ui.dsaStatus = e.target.value; renderDsa(el); };
    document.getElementById('dsaCompSel').onchange = e => { ui.dsaCompany = e.target.value; renderDsa(el); };
    const clr = document.getElementById('clearDsaFilters');
    if (clr) clr.onclick = () => { ui.dsaQuery = ''; ui.dsaTopic = 'all'; ui.dsaDiff = 'all'; ui.dsaStatus = 'all'; ui.dsaCompany = 'all'; renderDsa(el); };

    el.querySelectorAll('[data-solve-dsa]').forEach(b => b.addEventListener('click', () => {
      const done = Store.toggleDsaSolved(b.dataset.solveDsa);
      toast(done ? 'Problem marked solved!' : 'Marked unsolved', done ? 'success' : '');
      renderDsa(el); updateNavProgress();
    }));
    el.querySelectorAll('[data-star-dsa]').forEach(b => b.addEventListener('click', () => {
      const starred = Store.toggleDsaStarred(b.dataset.starDsa);
      toast(starred ? 'Added to revision list ★' : 'Removed from revision list');
      renderDsa(el);
    }));
    el.querySelectorAll('[data-open-dsa]').forEach(b => b.addEventListener('click', () => openDsaDrawer(b.dataset.openDsa)));

    document.getElementById('pickRandomDsa').onclick = () => {
      const unsolved = allProblems.filter(p => !Store.isDsaSolved(p.id));
      const pool = unsolved.length ? unsolved : allProblems;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      openDsaDrawer(pick.id);
    };
    document.getElementById('toggleAllTopics').onclick = () => {
      if (expanded.length >= DSA_TOPICS.length / 2) Store.setExpandedTopics([]);
      else Store.setExpandedTopics(DSA_TOPICS.map(t => t.id));
      renderDsa(el);
    };
    document.getElementById('exportBtn').onclick = triggerExport;
    document.getElementById('importBtn').onclick = () => document.getElementById('importFileInput').click();
  }

  function openDsaDrawer(probId) {
    let prob = null, topicTitle = '';
    for (const t of DSA_TOPICS) {
      const f = t.problems.find(p => p.id === probId);
      if (f) { prob = f; topicTitle = t.title; break; }
    }
    if (!prob) return;

    const solved = Store.isDsaSolved(prob.id);
    const starred = Store.isDsaStarred(prob.id);
    const noteText = Store.getDsaNote(prob.id);
    const shownCount = ui.revealedHints[prob.id] || 0;
    const lang = ui.activeCodeLang;

    openDrawer(
      `<div>
        <div class="flex wrap items-center gap-2 mb-2">
          <span class="badge badge-${prob.difficulty.toLowerCase()}">${prob.difficulty}</span>
          <span class="badge badge-primary">${esc(topicTitle)}</span>
          <span class="badge badge-neutral">${esc(prob.pattern)}</span>
          <span class="badge badge-neutral">${window.icon('clock')} ${esc(prob.time)}</span>
        </div>
        <h2 style="font-size:21px">${esc(prob.title)}</h2>
      </div>
      <button class="icon-btn" id="drawerCloseBtn">${window.ICONS.x}</button>`,
      `
      <div class="note-section">
        <h3>Problem Statement</h3>
        <p>${esc(prob.statement)}</p>
        <div class="flex wrap gap-2 mt-3">${prob.companies.map(cn => `<span class="co-tag">${esc(cn)}</span>`).join('')}</div>
      </div>

      <div class="note-section">
        <h3>Examples</h3>
        ${prob.examples.map((ex, i) => `
          <div class="example-box">
            <div><strong>Example ${i + 1}:</strong></div>
            <div>Input: ${esc(ex.input)}</div>
            <div>Output: <strong>${esc(ex.output)}</strong></div>
            ${ex.explain ? `<div class="muted" style="margin-top:4px">// ${esc(ex.explain)}</div>` : ''}
          </div>
        `).join('')}
      </div>

      <div class="note-section">
        <h3>Constraints</h3>
        <ul class="note-list mono" style="font-size:12.5px">${prob.constraints.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
      </div>

      <div class="note-section">
        <div class="flex items-center justify-between">
          <h3>${window.icon('lightbulb')} Progressive Hints</h3>
          ${shownCount < prob.hints.length ? `<button class="btn btn-soft btn-sm" id="revealHintBtn">Reveal Hint ${shownCount + 1}/${prob.hints.length}</button>` : `<span class="xs muted">All hints shown</span>`}
        </div>
        ${prob.hints.slice(0, shownCount).map((h, i) => `<div class="hint-item"><strong>Hint ${i + 1}:</strong> ${esc(h)}</div>`).join('')}
      </div>

      <div class="note-section">
        <div class="flex items-center justify-between wrap gap-2">
          <h3>Optimal Approach &amp; Complexity</h3>
          <div class="flex gap-2">
            <span class="badge badge-info mono">Time: ${esc(prob.tc)}</span>
            <span class="badge badge-purple mono">Space: ${esc(prob.sc)}</span>
          </div>
        </div>
        <p class="mt-2">${esc(prob.approach)}</p>
      </div>

      <div class="note-section">
        <div class="flex items-center justify-between wrap gap-2 mb-2">
          <h3>Reference Solution</h3>
          <div class="tabs">
            ${['python', 'java', 'cpp'].map(l => `<button class="tab-btn ${lang === l ? 'active' : ''}" style="padding:5px 11px;font-size:12px" data-lang="${l}">${l === 'cpp' ? 'C++' : l[0].toUpperCase() + l.slice(1)}</button>`).join('')}
          </div>
        </div>
        <div class="code-block">
          <div class="code-block-head">
            <span>${lang === 'cpp' ? 'solution.cpp' : lang === 'java' ? 'Solution.java' : 'solution.py'}</span>
            <button class="copy-btn" id="copySolutionBtn">${window.icon('copy')} Copy Code</button>
          </div>
          <pre><code>${highlightCode(prob.code[lang] || '', lang)}</code></pre>
        </div>
      </div>

      <div class="note-section">
        <h3>My Personal Notes <span class="xs muted">(Auto-saved locally)</span></h3>
        <textarea class="textarea" id="dsaNoteInput" style="width:100%" rows="3" placeholder="Jot down your intuition, tricky edge cases, or mistakes to avoid...">${esc(noteText)}</textarea>
      </div>
      `,
      `<button class="btn ${starred ? 'btn-soft' : 'btn-secondary'}" id="drawerStarDsa">
        ${starred ? window.icon('starFill') + ' Starred' : window.icon('star') + ' Star for Revision'}
      </button>
      <button class="btn ${solved ? 'btn-success' : 'btn-primary'}" id="drawerSolveDsa">
        ${window.icon('check')} ${solved ? 'Solved ✓' : 'Mark as Solved'}
      </button>`
    );

    document.getElementById('drawerCloseBtn').onclick = closeDrawer;
    const hintBtn = document.getElementById('revealHintBtn');
    if (hintBtn) hintBtn.onclick = () => {
      ui.revealedHints[prob.id] = shownCount + 1;
      openDsaDrawer(prob.id);
    };
    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
      ui.activeCodeLang = b.dataset.lang;
      openDsaDrawer(prob.id);
    }));
    document.getElementById('copySolutionBtn').onclick = () => {
      navigator.clipboard?.writeText(prob.code[lang] || '').then(() => toast('Solution copied!', 'success')).catch(() => toast('Selected!'));
    };
    const noteEl = document.getElementById('dsaNoteInput');
    noteEl.addEventListener('input', () => Store.setDsaNote(prob.id, noteEl.value));
    document.getElementById('drawerStarDsa').onclick = () => {
      Store.toggleDsaStarred(prob.id);
      openDsaDrawer(prob.id);
      if (ui.route === 'dsa') render();
    };
    document.getElementById('drawerSolveDsa').onclick = () => {
      const done = Store.toggleDsaSolved(prob.id);
      toast(done ? 'Awesome! Problem solved 🎉' : 'Marked unsolved', done ? 'success' : '');
      openDsaDrawer(prob.id);
      if (ui.route === 'dsa') render();
      updateNavProgress();
    };
  }

  // Export / Import / Reset
  function triggerExport() {
    const blob = new Blob([Store.exportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hirepath-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast('Progress exported as JSON', 'success');
  }

  // Bootstrap Global Listeners
  function init() {
    hydrateChrome();

    // Route from hash
    const initial = window.location.hash.replace('#', '');
    if (['dashboard', 'jobs', 'prep', 'companies', 'dsa'].includes(initial)) ui.route = initial;
    document.querySelectorAll('[data-route]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        navigate(el.dataset.route);
      });
    });
    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '');
      if (h && h !== ui.route) navigate(h);
    });

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', () => {
      Store.setTheme(Store.get().theme === 'dark' ? 'light' : 'dark');
      updateThemeIcon();
    });

    // Mobile Nav
    const openMob = () => {
      document.getElementById('mobileNav').classList.add('open');
      document.getElementById('mobileNavBackdrop').classList.add('open');
    };
    const closeMob = () => {
      document.getElementById('mobileNav').classList.remove('open');
      document.getElementById('mobileNavBackdrop').classList.remove('open');
    };
    document.getElementById('mobileMenuBtn').onclick = openMob;
    document.getElementById('mobileNavClose').onclick = closeMob;
    document.getElementById('mobileNavBackdrop').onclick = closeMob;

    // Drawer & Modal Backdrops
    document.getElementById('drawerBackdrop').onclick = closeDrawer;
    document.getElementById('modalBackdrop').onclick = closeModal;

    // Command Palette
    document.getElementById('cmdTrigger').onclick = openCmd;
    document.getElementById('cmdBackdrop').onclick = closeCmd;
    document.getElementById('cmdInput').addEventListener('input', e => renderCmdResults(e.target.value));
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCmd();
      } else if (e.key === 'Escape') {
        closeCmd();
        closeModal();
        closeDrawer();
      }
    });

    // Footer Actions
    document.getElementById('footerExportBtn').onclick = triggerExport;
    document.getElementById('footerResetBtn').onclick = () => {
      openModal(
        `<h3>Reset All Progress?</h3><button class="icon-btn" id="mClose">${window.ICONS.x}</button>`,
        `<p class="secondary">This will clear all saved jobs, applications, DSA checkmarks, personal notes, and quiz answers stored in your browser. Export a backup first if needed.</p>`,
        `<button class="btn btn-secondary" id="mCancel">Cancel</button>
         <button class="btn btn-danger" id="mConfirm">Yes, Reset Everything</button>`
      );
      document.getElementById('mClose').onclick = closeModal;
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mConfirm').onclick = () => {
        Store.resetAll();
        closeModal();
        toast('All local data reset');
        render();
      };
    };

    // Import JSON file handler
    document.getElementById('importFileInput').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Store.importJSON(reader.result);
          updateThemeIcon();
          toast('Progress imported successfully!', 'success');
          render();
        } catch (err) {
          toast('Invalid JSON backup file', 'warning');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Initial render
    document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.route === ui.route));
    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
