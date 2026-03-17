// ──────────────────────────────────────────────
// Interactive Dashboard Script
// ──────────────────────────────────────────────

// ––– Data –––
const DATA = {
  heroCards: [
    {
      type: 'ai',
      label: 'AI / Autonomous (ADS)',
      num: 0.6,
      unit: 'INJURY CRASHES / MILLION MILES',
      sub: 'Waymo rider-only · 7.1M miles · Phoenix, SF, LA',
      badge: '7.5× SAFER THAN HUMAN',
      tt: { title: 'AI / ADS Systems', body: 'Waymo driverless data across 7.1M miles in Phoenix, SF & LA (2023-2024). Fully autonomous - no human driver present.' }
    },
    {
      type: 'human',
      label: 'Human Drivers',
      num: 4.5,
      unit: 'INJURY CRASHES / MILLION MILES',
      sub: 'NHTSA benchmark · comparable road types',
      badge: '~32% UNDERREPORTED',
      tt: { title: 'Human Drivers', body: 'NHTSA national benchmark for comparable urban roads & conditions. Note: human crashes are underreported by ~32%.' }
    }
  ],

  improvements: [
    { label: 'Serious Injury+', width: 76, tt: { title: 'Serious Injury Crashes', body: 'AI vehicles reduced serious injury crashes by 76% vs the NHTSA human benchmark on equivalent urban road types.' } },
    { label: 'Airbag Deploy', width: 82, tt: { title: 'Airbag Deployments', body: 'Airbag deployments dropped 82%. AVs brake earlier and more consistently than humans.' } },
    { label: 'Any Injury', width: 80, tt: { title: 'Any Injury Crashes', body: 'All injury crashes combined reduced by 80%. Primary driver: elimination of distraction, fatigue, and impairment.' } },
    { label: 'Pedestrian Risk', width: 65, tt: { title: 'Pedestrian Risk', body: 'AV pedestrian incidents were very low (<7% of all AV crashes), partly due to conservative speed near sidewalks.' } }
  ],

  weaknesses: [
    { label: 'Dawn / Dusk', width: 85, val: '+425% vs human', tt: { title: 'Dawn & Dusk Lighting', body: 'Transitional lighting confuses LiDAR+camera fusion. AI crash risk spikes 5x vs human baseline.' } },
    { label: 'Junctions / Turns', width: 40, val: '+98% vs human', tt: { title: 'Junctions & Turns', body: 'Unprotected left turns and yielding pedestrians remain difficult for AV systems. ~2x the human baseline rate.' } },
    { label: 'Rear-End (Being Hit)', width: 34, val: '+68% vs human', tt: { title: 'Rear-End (Being Hit)', body: 'AVs brake conservatively, creating unexpected short stops that human drivers behind them misjudge.' } }
  ],

  conditions: {
    ai: [
      { label: 'Clear Day', width: 10, val: 'LOW', tt: { title: 'AI - Clear Daylight', body: 'AI excels in clear daylight on mapped urban roads.' } },
      { label: 'Rain', width: 28, val: 'MODERATE', tt: { title: 'AI - Rain', body: 'Rain degrades camera clarity. Risk roughly doubles but still lower than human in heavy rain.' } },
      { label: 'Dawn/Dusk', width: 90, val: 'HIGH', tt: { title: 'AI - Dawn/Dusk', body: "AI's worst condition. 5x higher crash risk due to sensor confusion." } },
      { label: 'Highway', width: 8, val: 'VERY LOW', tt: { title: 'AI - Highway', body: 'Structured highways with clear lane markings are ideal for AVs.' } }
    ],
    human: [
      { label: 'Clear Day', width: 36, val: 'MODERATE', tt: { title: 'Human - Clear Daylight', body: 'Even ideal conditions see crashes due to phone distraction and speeding.' } },
      { label: 'Rain', width: 62, val: 'HIGH', tt: { title: 'Human - Rain', body: 'Humans overestimate wet-weather ability. Hydroplaning and late braking spike crash rates.' } },
      { label: 'Dawn/Dusk', width: 50, val: 'ELEVATED', tt: { title: 'Human - Dawn/Dusk', body: 'Humans are also affected by glare, but less severely than current AI systems.' } },
      { label: 'Highway', width: 56, val: 'HIGH', tt: { title: 'Human - Highway', body: 'Highway fatigue and speeding are major factors. ~60% of US fatalities occur on highways.' } }
    ]
  },

  comparison: [
    { metric: 'Injury crash rate', ai: '0.6 / M mi', human: '4.5 / M mi', cat: 'ai-wins', ai_tag: 'good', human_tag: 'bad' },
    { metric: 'Distracted driving', ai: 'None', human: 'Leading cause', cat: 'ai-wins', ai_tag: 'good', human_tag: 'bad' },
    { metric: 'Fatigued driving', ai: 'Impossible', human: 'Major factor', cat: 'ai-wins', ai_tag: 'good', human_tag: 'bad' },
    { metric: 'Dawn / dusk conditions', ai: '5× higher risk', human: 'Baseline', cat: 'human-wins', ai_tag: 'bad', human_tag: 'good' },
    { metric: 'Unmapped roads', ai: 'Not deployable', human: 'Adapts instantly', cat: 'human-wins', ai_tag: 'bad', human_tag: 'good' },
    { metric: 'Complex social interactions', ai: 'Developing', human: 'Intuitive', cat: 'human-wins', ai_tag: 'bad', human_tag: 'good' }
  ],

  keyNumbers: [
    { label: 'US Road Deaths / Year', val: '~42,000' },
    { label: 'AV Miles Driven (Waymo)', val: '7.1M+' },
    { label: 'Human Distraction Factor', val: '~94%', color: 'human' },
    { label: 'Safety Factor Gain', val: '7.5×', color: 'ai' }
  ]
};

// ––– Themes –––
const themes = {
  light: {
    bg: 'white',
    surface: '#f5f5f5',
    surface2: '#e0e0e0',
    border: '#cccccc',
    text: '#666666',
    muted: '#999999',
    navBg: 'rgba(255, 255, 255, 0.95)'
  },
  dark: {
    bg: '#0a0a0f',
    surface: '#12121a',
    surface2: '#16161f',
    border: '#1e1e2e',
    text: '#cccccc',
    muted: '#5a5a78',
    navBg: 'rgba(10, 10, 15, 0.92)'
  }
};

let currentTheme = 'light';

function applyTheme(theme) {
  const root = document.documentElement;
  const vars = themes[theme];
  Object.keys(vars).forEach(key => {
    if (key === 'navBg') {
      document.querySelector('.sticky-nav').style.background = vars.navBg;
    } else {
      root.style.setProperty(`--${key}`, vars[key]);
    }
  });
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.textContent = theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode';
  }
}

function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  applyTheme(currentTheme);
}

// ––– Generator Functions –––
function genHeroGrid(data) {
  return data.map(card => `
    <div class="hero-card ${card.type}" data-tt-title="${card.tt.title}" data-tt="${card.tt.body}">
      <div class="card-label">${card.label}</div>
      <div class="hero-num" data-target="${card.num}">0.0</div>
      <div class="hero-unit">${card.unit}</div>
      <div class="hero-sub">${card.sub}</div>
      <div class="ratio-badge ${card.type}">${card.badge}</div>
    </div>
  `).join('');
}

function genBarChart(data, type = 'ai') {
  return data.map(item => `
    <div class="bar-row" data-tt-title="${item.tt.title}" data-tt="${item.tt.body}">
      <div class="bar-label">${item.label}</div>
      <div class="bar-track"><div class="bar-fill ${type}" data-w="${item.width}"><span class="bar-val">${item.val || '-' + item.width + '%'}</span></div></div>
    </div>
  `).join('');
}

function genConditionBars(aiData, humanData) {
  const aiHtml = aiData.map(item => `
    <div class="bar-row" data-tt-title="${item.tt.title}" data-tt="${item.tt.body}">
      <div class="bar-label" style="width: 80px; font-size: 9px;">${item.label}</div>
      <div class="bar-track"><div class="bar-fill ai" data-w="${item.width}"><span class="bar-val">${item.val}</span></div></div>
    </div>
  `).join('');

  const humanHtml = humanData.map(item => `
    <div class="bar-row" data-tt-title="${item.tt.title}" data-tt="${item.tt.body}">
      <div class="bar-label" style="width: 80px; font-size: 9px;">${item.label}</div>
      <div class="bar-track"><div class="bar-fill human" data-w="${item.width}"><span class="bar-val">${item.val}</span></div></div>
    </div>
  `).join('');

  return `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 4px;">
      <div>
        <p style="font-family: 'DM Mono', monospace; font-size: 9px; color: var(--ai); letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 14px;">AI VEHICLE</p>
        ${aiHtml}
      </div>
      <div>
        <p style="font-family: 'DM Mono', monospace; font-size: 9px; color: var(--human); letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 14px;">HUMAN DRIVER</p>
        ${humanHtml}
      </div>
    </div>
  `;
}

function genComparisonTable(data) {
  return `
    <table class="comp-table">
      <thead><tr><th>METRIC</th><th>AI / AV</th><th>HUMAN</th></tr></thead>
      <tbody>
        ${data.map(row => `
          <tr class="comp-row" data-cat="${row.cat}">
            <td>${row.metric}</td>
            <td><span class="tag ${row.ai_tag}">${row.ai}</span></td>
            <td><span class="tag ${row.human_tag}">${row.human}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function genKeyNumbers(data) {
  return data.map(item => `
    <div style="background: var(--surface); padding: 24px;">
      <div style="font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.15em; color: var(--muted); text-transform: uppercase; margin-bottom: 10px;">${item.label}</div>
      <div style="font-family: 'Bebas Neue', sans-serif; font-size: 38px; line-height: 1;${item.color ? ` color: var(--${item.color});` : ''}">${item.val}</div>
    </div>
  `).join('');
}

function genSimulator() {
  return `
    <div style="background: var(--surface); padding: 32px; border-radius: 4px;">
      <div style="font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.15em; color: var(--muted); text-transform: uppercase; margin-bottom: 16px;">DRAG TO SIMULATE</div>
      <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 32px;">
        <span style="font-size: 14px; color: var(--text);">Miles Driven:</span>
        <input type="range" id="miles-slider" min="1" max="100" value="10" style="flex: 1;">
        <span id="miles-val" style="font-family: 'Bebas Neue', sans-serif; font-size: 24px; color: var(--ai);">10M</span>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
        <div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="font-size: 12px; color: var(--ai);">AI / AV CRASHES</span>
            <span id="sim-ai-num" style="font-family: 'Bebas Neue', sans-serif; font-size: 20px; color: var(--ai);">6</span>
          </div>
          <div style="height: 8px; background: var(--surface2); border-radius: 4px; overflow: hidden;">
            <div id="sim-ai-bar" style="height: 100%; background: var(--ai); width: 50%;"></div>
          </div>
        </div>
        <div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="font-size: 12px; color: var(--human);">HUMAN CRASHES</span>
            <span id="sim-human-num" style="font-family: 'Bebas Neue', sans-serif; font-size: 20px; color: var(--human);">45</span>
          </div>
          <div style="height: 8px; background: var(--surface2); border-radius: 4px; overflow: hidden;">
            <div id="sim-human-bar" style="height: 100%; background: var(--human); width: 100%;"></div>
          </div>
        </div>
      </div>
      <div style="text-align: center; margin-top: 24px; font-size: 14px; color: var(--accent);">
        <span style="font-family: 'Bebas Neue', sans-serif; font-size: 32px;" id="sim-saved">39</span> crashes prevented
      </div>
    </div>
  `;
}

// ––– Initialize HTML from Data –––
function initDashboard() {
  const heroGrid = document.getElementById('hero-grid');
  if (heroGrid) heroGrid.innerHTML = genHeroGrid(DATA.heroCards);

  const t1 = document.getElementById('t-reduction-bars');
  if (t1) t1.innerHTML = genBarChart(DATA.improvements);

  const t2 = document.getElementById('t-weaknesses-bars');
  if (t2) t2.innerHTML = genBarChart(DATA.weaknesses, 'warn');

  const t3 = document.getElementById('t-conditions-bars');
  if (t3) t3.innerHTML = genConditionBars(DATA.conditions.ai, DATA.conditions.human);

  const comp = document.getElementById('comp-table-container');
  if (comp) comp.innerHTML = genComparisonTable(DATA.comparison);

  const keyNumbers = document.getElementById('key-numbers');
  if (keyNumbers) keyNumbers.innerHTML = genKeyNumbers(DATA.keyNumbers);

  // simulator
  const simCont = document.getElementById('simulator-container');
  if (simCont) {
    simCont.innerHTML = genSimulator();
    const slider = document.getElementById('miles-slider');
    if (slider) slider.addEventListener('input', updateSim);
  }

  // theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
}

// ––– Tooltip System –––
const tooltip = document.getElementById('tooltip');

function bindTT(el) {
  el.addEventListener('mouseenter', (e) => {
    const title = el.dataset.ttTitle || '';
    const body = el.dataset.tt || '';
    document.getElementById('tt-title').textContent = title;
    document.getElementById('tt-body').textContent = body;
    tooltip.classList.add('show');
  });

  el.addEventListener('mousemove', (e) => {
    tooltip.style.left = (e.clientX + 12) + 'px';
    tooltip.style.top = (e.clientY + 12) + 'px';
  });

  el.addEventListener('mouseleave', () => {
    tooltip.classList.remove('show');
  });
}

function bindAllTooltips() {
  document.querySelectorAll('[data-tt-title]').forEach(bindTT);
}

// ––– Tab Switching –––
function switchTab(tabId, btn) {
  // Hide all panels
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

  // Show selected panel
  document.getElementById(tabId).classList.add('active');
  btn.classList.add('active');
}

// ––– Navigation Scroll –––
const secs = ['s-overview', 's-severity', 's-causes', 's-compare', 's-simulator', 's-timeline', 's-numbers'];

function scrollSec(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

window.addEventListener('scroll', () => {
  const scroll = window.scrollY + 140;
  let active = 0;
  secs.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scroll) active = i;
  });
  document.querySelectorAll('.nav-btn').forEach((b, i) => {
    b.classList.toggle('active', i === active);
  });
});

// ––– Hero Numbers Animation –––
function animateNumber(el, target) {
  const duration = 1400;
  const start = Date.now();
  const startVal = 0;

  function update() {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    const current = Math.round(startVal + (target - startVal) * easeProgress);
    el.textContent = current.toFixed(1);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  update();
}

function animateHeroNumbers() {
  document.querySelectorAll('.hero-num[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    animateNumber(el, target);
  });
}

// ––– Bar Chart Animation –––
function animateBars() {
  document.querySelectorAll('.bar-fill').forEach(bar => {
    const width = bar.dataset.w || '0';
    bar.style.width = width + '%';
  });
}

window.addEventListener('load', animateBars);

// ––– Filter Table –––
function filterTable(category, btn) {
  const rows = document.querySelectorAll('.comp-row');
  rows.forEach(row => {
    if (category === 'all') {
      row.classList.remove('hidden');
    } else {
      row.classList.toggle('hidden', !row.classList.contains(category) && row.dataset.cat !== category);
    }
  });

  // Update button state
  document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ––– Simulator –––
function updateSim() {
  const miles = parseInt(document.getElementById('miles-slider').value);
  const aiRate = 0.6;
  const humanRate = 4.5;

  const aiCrashes = Math.round(miles * aiRate);
  const humanCrashes = Math.round(miles * humanRate);
  const saved = Math.round(miles * (humanRate - aiRate));

  // Update display
  document.getElementById('miles-val').textContent = miles + 'M';
  document.getElementById('sim-ai-num').textContent = aiCrashes;
  document.getElementById('sim-human-num').textContent = humanCrashes;
  document.getElementById('sim-saved').textContent = saved;

  // Update progress bars
  const maxCrashes = Math.max(aiCrashes, humanCrashes);
  document.getElementById('sim-ai-bar').style.width = (aiCrashes / maxCrashes * 100) + '%';
  document.getElementById('sim-human-bar').style.width = (humanCrashes / maxCrashes * 100) + '%';
}

// ––– Reveal Animation on Scroll –––
function checkReveal() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkReveal);
window.addEventListener('load', checkReveal);

// ––– Timeline Chart –––
(function() {
  const data = [
    { year: '2022', av: 6.5, human: 4.2, note: 'Limited data phase' },
    { year: '2023', av: 2.8, human: 4.3, note: 'Scale-up begins' },
    { year: '2024', av: 0.6, human: 4.5, note: 'Current' }
  ];

  const svg = document.getElementById('tl-svg');
  if (!svg) return;

  const W = 800, H = 200;
  const PAD = { l: 32, r: 20, t: 20, b: 30 };
  const cW = W - PAD.l - PAD.r, cH = H - PAD.t - PAD.b;
  const n = data.length, maxV = 10;
  const xp = i => PAD.l + (i / (n - 1)) * cW;
  const yp = v => PAD.t + cH - (v / maxV) * cH;

  let html = '';

  // Grid lines
  [0, 2, 4, 6, 8, 10].forEach(v => {
    const y = yp(v);
    html += '<line class="tl-grid-line" x1="' + PAD.l + '" y1="' + y + '" x2="' + (W - PAD.r) + '" y2="' + y + '"/>';
    html += '<text class="tl-label-text" x="' + (PAD.l - 4) + '" y="' + (y + 4) + '" text-anchor="end">' + v + '</text>';
  });

  // Year labels
  data.forEach((d, i) => {
    html += '<text class="tl-label-text" x="' + xp(i) + '" y="' + (H - 4) + '" text-anchor="middle">' + d.year + '</text>';
  });

  // Lines
  const hPath = data.map((d, i) => (i === 0 ? 'M' : 'L') + xp(i) + ',' + yp(d.human)).join(' ');
  const aPath = data.map((d, i) => (i === 0 ? 'M' : 'L') + xp(i) + ',' + yp(d.av)).join(' ');
  html += '<path class="tl-line human" d="' + hPath + '"/>';
  html += '<path class="tl-line ai" d="' + aPath + '"/>';

  const lx = xp(n - 1), ly = yp(data[n - 1].av);
  html += '<text class="tl-annotation" x="' + (lx - 8) + '" y="' + (ly - 12) + '" text-anchor="end">7.5x safer</text>';

  svg.innerHTML = html;

  // Add interactive dots
  data.forEach((d, i) => {
    ['human', 'ai'].forEach(type => {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('class', 'tl-dot ' + type);
      c.setAttribute('cx', xp(i));
      c.setAttribute('cy', yp(type === 'ai' ? d.av : d.human));
      c.setAttribute('r', 5);
      c.dataset.ttTitle = d.year + ' — ' + (type === 'ai' ? 'AI' : 'Human') + ': ' + (type === 'ai' ? d.av : d.human) + '/M miles';
      c.dataset.tt = d.note + ' | ' + (type === 'ai' ? 'AV' : 'Human') + ' crash rate: ' + (type === 'ai' ? d.av : d.human) + ' per million miles.';
      bindTT(c);
      svg.appendChild(c);
    });
  });
})();

// ––– Initialize –––
window.addEventListener('load', () => {
  applyTheme('light');
  updateSim();
  checkReveal();
});
