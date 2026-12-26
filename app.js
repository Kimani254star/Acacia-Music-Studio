/* ======================================================
   STORAGE & DEFAULT STATE
====================================================== */
const STORAGE_KEY = 'mustich_studio_state_v1';
const DEFAULT_STATE = {
  sessions: [
    { id: 1, title: 'Midnight Bassline Mix', chain: 'Ableton · FabFilter Pro-Q', tab: 'Active', status: 'Slow · 3.1×', statusType: 'slow' },
    { id: 2, title: 'Lead Vocal Comping', chain: 'Pro Tools · Auto-Tune Pro', tab: 'Active', status: 'Healthy', statusType: 'healthy' },
    { id: 3, title: 'Drum Bus Mastering', chain: 'Logic · SSL G-Master Comp', tab: 'Active', status: 'Waiting on you', statusType: 'waiting' },
    { id: 4, title: 'Synth Pad Automation', chain: 'Ableton · Diva · EchoBoy', tab: 'Active', status: 'Healthy', statusType: 'healthy' },
    { id: 5, title: 'Intro Rain & Foley', chain: 'Ableton · Granulator II', tab: 'Paused', status: 'Paused', statusType: 'next' },
    { id: 6, title: 'Outro Tape Delay', chain: 'Ableton · Soundtoys', tab: 'Drafts', status: 'Draft', statusType: 'next' }
  ],
  approvals: [
    { id: 'AP-214', title: "Master v3 for 'Neon Nights'", meta: 'Mastering · requested by Leo Park', age: '12m', status: 'Pending' },
    { id: 'AP-219', title: 'Approve vocal tuning on Track 04', meta: 'Vocal Stems · auto-render complete', age: '28m', status: 'Pending' },
    { id: 'AP-221', title: 'Clear sample license for Intro Beat', meta: 'Midnight Tape · legal sign-off', age: '1h', status: 'Pending' }
  ],
  history: [
    { id: 'RUN-904', job: 'Midnight Bassline Mix', format: 'WAV 24-bit', duration: '4.1s', status: 'Success', time: '10:42' },
    { id: 'RUN-903', job: 'Lead Vocal Comping', format: 'FLAC', duration: '3.6s', status: 'Success', time: '10:18' },
    { id: 'RUN-902', job: 'Album Master Export', format: 'WAV 32-bit', duration: '12.4s', status: 'Slow', time: '09:40' },
    { id: 'RUN-901', job: 'Radio Edit Stems', format: 'MP3 320kbps', duration: '2.9s', status: 'Success', time: '09:12' }
  ],
  bookings: [
    { id: 1, client: 'Sauti Collective', room: 'Room A (SSL Suite)', date: '2026-12-20', hours: 4, payment: 'M-Pesa (Paid)', total: 14000 },
    { id: 2, client: 'Zuri Wave', room: 'Vocal Booth (U87)', date: '2026-12-21', hours: 2, payment: 'M-Pesa (Pending)', total: 7000 }
  ],
  artists: [
    { name: 'Zuri Wave', role: 'Lead Vocalist', tracks: 4, split: 45, status: 'Active' },
    { name: 'Dana Kim', role: 'Producer / Engineer', tracks: 9, split: 35, status: 'Active' },
    { name: 'Leo Park', role: 'Songwriter', tracks: 3, split: 20, status: 'Active' }
  ],
  gear: [
    { name: 'Neumann U87 Ai', category: 'Microphone', status: 'Operational' },
    { name: 'SSL 4000 G+ Console', category: 'Mixer', status: 'In Use' },
    { name: 'Genelec 8341A Monitors', category: 'Monitoring', status: 'Operational' },
    { name: 'Universal Audio Apollo x8', category: 'Interface', status: 'Maintenance' },
    { name: 'Neve 1073 Preamp', category: 'Preamp', status: 'Operational' }
  ],
  invoices: [
    { id: 'INV-401', client: 'Sauti Collective', service: 'Room A SSL Suite (4h)', code: 'SK19X72MPA', amount: 14000, status: 'Paid' },
    { id: 'INV-402', client: 'Zuri Wave', service: 'Vocal Tracking & Comping', code: 'SK20P41MPB', amount: 7000, status: 'Pending' },
    { id: 'INV-403', client: 'Nairobi Beats', service: 'Album Mastering (6 tracks)', code: 'SK18Q99MPC', amount: 24000, status: 'Paid' }
  ],
  expenses: 8500,
  masteringChain: [
    { name: 'Linear Phase EQ', desc: 'Sub cut 28Hz · Air shelf +1.2dB', on: true },
    { name: 'Glue Compressor', desc: 'Ratio 2:1 · Attack 10ms · Auto rel', on: true },
    { name: 'True Peak Limiter', desc: 'Ceiling -1.0 dBTP · Lookahead 2ms', on: true }
  ],
  bpm: 124,
  tracks: [
    { name: 'Kick', steps: [1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0], vol: 0.9, muted: false, solo: false, pan: 0 },
    { name: 'Snare', steps: [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0], vol: 0.75, muted: false, solo: false, pan: 0 },
    { name: 'Hi-Hat', steps: [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1], vol: 0.55, muted: false, solo: false, pan: -0.2 },
    { name: 'Clap', steps: [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0], vol: 0.6, muted: false, solo: false, pan: 0.15 },
    { name: '808 Bass', steps: [1,0,0,1,0,0,1,0,1,0,0,0,0,1,0,0], vol: 0.85, muted: false, solo: false, pan: 0 }
  ]
};

let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || JSON.parse(JSON.stringify(DEFAULT_STATE));
if (!state.invoices) state.invoices = JSON.parse(JSON.stringify(DEFAULT_STATE.invoices));
if (typeof state.expenses !== 'number') state.expenses = DEFAULT_STATE.expenses;
const undoStack = [];
const redoStack = [];
const THEME_KEY = 'mustich_theme';
const FONT_KEY = 'mustich_font';

window.applyTheme = function(theme) {
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.classList.toggle('light', !isDark);
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  const icon = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');
  if (icon) icon.textContent = isDark ? '☀️' : '🌙';
  if (label) label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  if (typeof renderDotChart === 'function' && document.getElementById('dotChartContainer')) {
    renderDotChart();
  }
};

window.toggleTheme = function() {
  const isCurrentlyDark = document.documentElement.classList.contains('dark');
  window.applyTheme(isCurrentlyDark ? 'light' : 'dark');
  if (typeof showToast === 'function') {
    showToast(isCurrentlyDark ? 'Switched to Light Mode' : 'Switched to Dark Mode');
  }
};

window.applyFont = function(fontValue) {
  if (!fontValue) return;
  document.documentElement.style.setProperty('--app-font', fontValue);
  if (document.body) document.body.style.fontFamily = fontValue;
  localStorage.setItem(FONT_KEY, fontValue);
  const sel = document.getElementById('fontSelector');
  if (sel && sel.value !== fontValue) sel.value = fontValue;
  const fontName = fontValue.split(',')[0].replace(/['"]/g, '');
  if (typeof showToast === 'function') {
    showToast(`Font changed to ${fontName}`);
  }
};
window.setFontFamily = window.applyFont;

function initAppearance() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  window.applyTheme(savedTheme);
  const savedFont = localStorage.getItem(FONT_KEY) || "'Inter', sans-serif";
  document.documentElement.style.setProperty('--app-font', savedFont);
  if (document.body) document.body.style.fontFamily = savedFont;
  const sel = document.getElementById('fontSelector');
  if (sel) sel.value = savedFont;
}
function saveState(pushUndo = false) {
  if (pushUndo) {
    undoStack.push(JSON.stringify(state));
    if (undoStack.length > 30) undoStack.shift();
    redoStack.length = 0;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateSidebarCounts();
  queueCloudPush();
}
function undoState() {
  if (!undoStack.length) { showToast('Nothing to undo'); return; }
  redoStack.push(JSON.stringify(state));
  state = JSON.parse(undoStack.pop());
  saveState(true); renderAll(); showToast('Undid last action');
}
function redoState() {
  if (!redoStack.length) { showToast('Nothing to redo'); return; }
  undoStack.push(JSON.stringify(state));
  state = JSON.parse(redoStack.pop());
  saveState(true); renderAll(); showToast('Redid action');
}
function exportBackupJSON() {
  const payload = { state, theme: localStorage.getItem(THEME_KEY) || 'light', font: localStorage.getItem(FONT_KEY) || "'Inter', sans-serif" };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'acacia-music-studio-backup.json'; a.click();
  URL.revokeObjectURL(url); showToast('Exported acacia-music-studio-backup.json');
}
function importBackupJSON(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if (data.state) state = data.state;
      if (data.theme) applyTheme(data.theme);
      if (data.font) setFontFamily(data.font);
      saveState(true); renderAll(); showToast('Studio backup restored!');
    } catch { showToast('Invalid JSON backup file'); }
  };
  reader.readAsText(file);
}
function resetAllData() {
  localStorage.removeItem(STORAGE_KEY);
  state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  saveState();
  renderAll();
  showToast('Studio workspace reset to defaults');
}

/* ======================================================
   NAVIGATION & SEARCH
====================================================== */
let currentView = 'Overview';
let currentOverviewTab = 'Active';
let currentApprovalFilter = 'Pending';
let currentTimeframe = 'today';
let globalQuery = '';
let retriesPaused = false;

function navigate(view) {
  currentView = view;
  document.getElementById('pageTitle').textContent = view;
  document.querySelectorAll('.studio-view').forEach(v => v.classList.add('hidden'));
  const target = document.getElementById(`view-${view}`);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-item').forEach(btn => {
    const active = btn.dataset.nav === view;
    btn.className = active
      ? 'nav-item flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium bg-elevated text-white border border-hairline transition'
      : 'nav-item flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-400 hover:bg-elevated/60 hover:text-zinc-100 border border-transparent transition';
  });
  document.querySelectorAll('.rail-btn').forEach(btn => {
    const active = btn.dataset.rail === view;
    btn.className = active
      ? 'rail-btn flex h-9 w-9 items-center justify-center rounded-lg bg-elevated text-lime-accent border border-hairline transition'
      : 'rail-btn flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:text-white hover:bg-elevated border border-transparent transition';
  });
  if (window.innerWidth < 1024) {
    document.getElementById('mainSidebar').classList.add('-translate-x-full');
    document.getElementById('sidebarOverlay').classList.add('hidden');
  }
  renderAll();
}

function toggleMobileSidebar() {
  document.getElementById('mainSidebar').classList.toggle('-translate-x-full');
  document.getElementById('sidebarOverlay').classList.toggle('hidden');
}

function handleGlobalSearch(val) {
  globalQuery = val.trim().toLowerCase();
  renderAll();
}

function updateSidebarCounts() {
  const pendingApprovals = state.approvals.filter(a => a.status === 'Pending').length;
  document.getElementById('navSessionsCount').textContent = state.sessions.length;
  document.getElementById('navApprovalsBadge').textContent = pendingApprovals;
  document.getElementById('overviewApprovalBadge').textContent = pendingApprovals;
  document.getElementById('navHistoryCount').textContent = state.history.length;
  document.getElementById('navBookingsCount').textContent = state.bookings.length;
  document.getElementById('navGearCount').textContent = state.gear.length;
  const invEl = document.getElementById('navInvoicesCount');
  if (invEl) invEl.textContent = (state.invoices || []).length;
}

/* ======================================================
   CLOCK & TOASTS
====================================================== */
function updateClock() {
  const now = new Date();
  document.getElementById('liveClock').textContent =
    now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }) + ' · ' +
    now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
}
setInterval(updateClock, 1000); updateClock();

function showToast(msg) {
  const c = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast-enter pointer-events-auto flex items-center gap-2 rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-xs font-medium text-white shadow-xl';
  el.innerHTML = `<span class="h-1.5 w-1.5 rounded-full bg-lime-accent"></span><span>${msg}</span>`;
  c.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

/* ======================================================
   WEB AUDIO SYNTH ENGINE (SEQUENCER + SOUND LIBRARY)
====================================================== */
let audioCtx = null;
let masterGain = null;
let analyserNode = null;
let masterVolume = 0.8;
let isPlaying = false;
let currentStep = 0;
let seqTimer = null;

function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = masterVolume;
    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 256;
    masterGain.connect(analyserNode);
    analyserNode.connect(audioCtx.destination);
    startVisualizerLoop();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function setMasterVolume(val) {
  masterVolume = val / 100;
  if (masterGain) masterGain.gain.value = masterVolume;
}

function triggerSound(type, vol = 0.8) {
  ensureAudio();
  const t = audioCtx.currentTime;
  const g = audioCtx.createGain();
  g.connect(masterGain);

  if (type === 'Kick' || type === '808 Sub') {
    const osc = audioCtx.createOscillator();
    osc.frequency.setValueAtTime(type === '808 Sub' ? 95 : 150, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + (type === '808 Sub' ? 0.35 : 0.14));
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (type === '808 Sub' ? 0.38 : 0.18));
    osc.connect(g); osc.start(t); osc.stop(t + 0.4);
  } else if (type === 'Snare' || type === 'Clap') {
    const bufferSize = audioCtx.sampleRate * 0.12;
    const buf = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const noise = audioCtx.createBufferSource();
    noise.buffer = buf;
    const filter = audioCtx.createBiquadFilter();
    filter.type = type === 'Clap' ? 'bandpass' : 'highpass';
    filter.frequency.value = type === 'Clap' ? 1400 : 900;
    g.gain.setValueAtTime(vol * 0.65, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    noise.connect(filter); filter.connect(g); noise.start(t);
  } else if (type === 'Hi-Hat') {
    const osc = audioCtx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(6200, t);
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass'; filter.frequency.value = 5000;
    g.gain.setValueAtTime(vol * 0.25, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(filter); filter.connect(g); osc.start(t); osc.stop(t + 0.06);
  } else if (type === '808 Bass') {
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(65.41, t);
    g.gain.setValueAtTime(vol * 0.85, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    osc.connect(g); osc.start(t); osc.stop(t + 0.32);
  } else {
    const osc = audioCtx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(440, t + 0.18);
    g.gain.setValueAtTime(vol * 0.2, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    osc.connect(g); osc.start(t); osc.stop(t + 0.26);
  }
}

function toggleSequencer() {
  isPlaying = !isPlaying;
  document.getElementById('seqPlayLabel').textContent = isPlaying ? '■ Stop Beat' : '▶ Play Beat';
  document.getElementById('footerPlayIcon').textContent = isPlaying ? '■' : '▶';
  if (isPlaying) {
    ensureAudio();
    const stepMs = (60 / state.bpm / 4) * 1000;
    const tick = () => {
      const anySolo = state.tracks.some(tr => tr.solo);
      state.tracks.forEach((tr, ti) => {
        const audible = anySolo ? tr.solo : !tr.muted;
        if (tr.steps[currentStep] && audible) {
          triggerSound(tr.name, tr.vol);
          const vu = document.getElementById(`vu-${ti}`);
          if (vu) { vu.style.height = `${Math.round(tr.vol * 100)}%`; setTimeout(() => { if (vu) vu.style.height = '8%'; }, 140); }
        }
      });
      document.querySelectorAll('.seq-step').forEach(el => {
        el.classList.toggle('step-playhead', Number(el.dataset.step) === currentStep);
      });
      document.getElementById('footerStepText').textContent = `STEP ${String(currentStep + 1).padStart(2, '0')}`;
      document.getElementById('footerProgressBar').style.width = `${((currentStep + 1) / 16) * 100}%`;
      currentStep = (currentStep + 1) % 16;
    };
    tick();
    seqTimer = setInterval(tick, stepMs);
  } else {
    clearInterval(seqTimer);
    document.querySelectorAll('.seq-step').forEach(el => el.classList.remove('step-playhead'));
  }
}

function setBpm(val) {
  state.bpm = Number(val);
  document.getElementById('bpmValue').textContent = val;
  document.getElementById('footerBpm').textContent = val;
  saveState();
  if (isPlaying) { toggleSequencer(); toggleSequencer(); }
}

/* ======================================================
   VIEW 1: OVERVIEW RENDERING
====================================================== */
const tfData = {
  today: { heading: 'Renders today', metric: '340', badge: '+20.4%', compare: 'vs last Wednesday', success: '98.4%', median: '4.1s', bars: [1,1,2,1,4,2,1,1,2,3,4,6,8,10,9,7,5,2,1,1,2,1,3,1,2,1,1,1] },
  '7d': { heading: 'Renders · 7 days', metric: '2,184', badge: '+14.8%', compare: 'vs previous week', success: '99.1%', median: '3.8s', bars: [4,5,7,6,8,9,6,5,7,8,10,9,8,7,6,8,9,7,5,6,7,8,6,5,4,6,5,7] },
  '30d': { heading: 'Renders · 30 days', metric: '9,412', badge: '+31.2%', compare: 'vs previous month', success: '98.9%', median: '3.6s', bars: [6,7,5,8,9,7,10,8,9,7,6,8,9,10,8,7,9,8,6,7,8,9,7,8,6,7,8,9] }
};

function setTimeframe(tf) {
  currentTimeframe = tf;
  document.querySelectorAll('.tf-btn').forEach(b => {
    const active = b.dataset.tf === tf;
    b.className = active
      ? 'tf-btn rounded-md px-3 py-1 text-xs font-medium bg-elevated text-white border border-hairline transition'
      : 'tf-btn rounded-md px-3 py-1 text-xs font-medium text-zinc-400 hover:text-white border border-transparent transition';
  });
  const d = tfData[tf];
  document.getElementById('chartHeading').textContent = d.heading;
  document.getElementById('heroMetric').textContent = d.metric;
  document.getElementById('heroBadge').textContent = d.badge;
  document.getElementById('heroCompare').textContent = d.compare;
  document.getElementById('statSuccess').textContent = d.success;
  document.getElementById('statMedian').textContent = d.median;
  renderDotChart();
}

function renderDotChart() {
  const c = document.getElementById('dotChartContainer');
  const bars = tfData[currentTimeframe].bars;
  const styles = getComputedStyle(document.documentElement);
  const dotDefault = document.documentElement.classList.contains('dark') ? 'rgba(255,255,255,0.82)' : 'rgba(15,23,42,0.78)';
  const dotInactive = styles.getPropertyValue('--dot-empty').trim() || '#e2e8f0';
  const dotPeak = styles.getPropertyValue('--dot-active').trim() || '#65a30d';
  c.innerHTML = bars.map((val, idx) => {
    const dots = Array.from({ length: 10 }, (_, r) => {
      const active = r < val;
      const bg = active
        ? (currentTimeframe === 'today' && idx === 16 && r === val - 1 ? dotPeak : (currentTimeframe === 'today' && idx === 13 && r >= val - 2 ? '#f43f5e' : dotDefault))
        : dotInactive;
      return `<span class="dot-cell w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${active ? 'active' : ''}" style="background:${bg}"></span>`;
    }).join('');
    return `<div class="chart-col relative flex-1 flex flex-col-reverse items-center gap-[3px] h-full cursor-pointer">
      <span class="dot-col-tooltip opacity-0 transition absolute -top-7 left-1/2 -translate-x-1/2 rounded bg-white px-1.5 py-0.5 text-[10px] font-mono font-bold text-black whitespace-nowrap pointer-events-none">${val * 12}</span>
      ${dots}
    </div>`;
  }).join('');
}

function togglePauseRetries() {
  retriesPaused = !retriesPaused;
  const btn = document.getElementById('pauseRetriesBtn');
  btn.textContent = retriesPaused ? 'Resume retries' : 'Pause retries · 15 min';
  btn.className = retriesPaused
    ? 'rounded-full bg-lime-accent px-3.5 py-1.5 text-[11px] font-semibold text-black transition cursor-pointer'
    : 'rounded-full bg-white hover:bg-lime-accent px-3.5 py-1.5 text-[11px] font-semibold text-black transition cursor-pointer';
  showToast(retriesPaused ? 'Retries paused for 15 minutes' : 'Retries resumed');
}

function setOverviewTab(tab) {
  currentOverviewTab = tab;
  document.querySelectorAll('.stab-btn').forEach(b => {
    const active = b.dataset.stab === tab;
    b.classList.toggle('text-white', active);
    b.classList.toggle('text-zinc-500', !active);
    b.querySelector('.stab-ind').classList.toggle('hidden', !active);
  });
  renderOverview();
}

function renderOverview() {
  renderDotChart();
  document.getElementById('stabActive').textContent = state.sessions.filter(s => s.tab === 'Active').length;
  document.getElementById('stabPaused').textContent = state.sessions.filter(s => s.tab === 'Paused').length;
  document.getElementById('stabDrafts').textContent = state.sessions.filter(s => s.tab === 'Drafts').length;

  const list = state.sessions.filter(s => s.tab === currentOverviewTab && (!globalQuery || s.title.toLowerCase().includes(globalQuery) || s.chain.toLowerCase().includes(globalQuery)));
  document.getElementById('overviewSessionsList').innerHTML = list.length ? list.map(s => {
    const badge = s.statusType === 'slow'
      ? `<span class="rounded-full bg-rose-500/15 border border-rose-500/30 px-2.5 py-0.5 text-[10px] font-mono text-rose-400">${s.status}</span>`
      : s.statusType === 'waiting'
      ? `<span class="rounded-full bg-lime-accent px-2.5 py-0.5 text-[10px] font-mono font-bold text-black">${s.status}</span>`
      : `<span class="rounded-full bg-elevated border border-hairline px-2.5 py-0.5 text-[10px] font-mono text-emerald-400">${s.status}</span>`;
    const bars = Array.from({ length: 14 }, (_, i) => `<span class="w-[2px] rounded-full bg-zinc-600 ${i % 3 === 0 ? 'meter-bar-pulse' : ''}" style="height:${6 + ((s.id * 5 + i * 3) % 10)}px"></span>`).join('');
    return `<div onclick="navigate('Sessions')" class="flex items-center justify-between gap-3 py-3 px-2 rounded-lg hover:bg-elevated/60 cursor-pointer transition">
      <div class="min-w-0 flex-1"><div class="truncate text-xs font-medium text-white">${s.title}</div><div class="truncate text-[11px] font-mono text-zinc-500">${s.chain}</div></div>
      <div class="hidden sm:flex items-center gap-[3px]">${bars}</div>
      ${badge}
    </div>`;
  }).join('') : `<div class="py-8 text-center text-xs text-zinc-500">No sessions in ${currentOverviewTab}.</div>`;

  const pend = state.approvals.filter(a => a.status === 'Pending' && (!globalQuery || a.title.toLowerCase().includes(globalQuery))).slice(0, 3);
  document.getElementById('overviewApprovalsList').innerHTML = pend.length ? pend.map(a => `
    <div class="rounded-xl border border-hairline bg-obsidian p-3 space-y-2.5">
      <div class="flex items-start justify-between gap-2">
        <div><div class="text-[10px] font-mono text-zinc-500">${a.id}</div><div class="text-xs font-semibold text-white mt-0.5">${a.title}</div><div class="text-[11px] text-zinc-400">${a.meta}</div></div>
        <span class="text-[10px] font-mono text-zinc-500">${a.age}</span>
      </div>
      <div class="flex gap-2">
        <button onclick="resolveApproval('${a.id}', 'Approved')" class="rounded-full bg-white hover:bg-lime-accent px-3 py-1 text-[11px] font-semibold text-black cursor-pointer">Approve</button>
        <button onclick="resolveApproval('${a.id}', 'Declined')" class="rounded-full border border-hairline bg-panel hover:text-rose-400 px-3 py-1 text-[11px] text-zinc-300 cursor-pointer">Decline</button>
      </div>
    </div>
  `).join('') : `<div class="rounded-xl border border-dashed border-hairline py-6 text-center text-xs text-zinc-500">All approvals cleared.</div>`;
}

/* ======================================================
   VIEW 2: SEQUENCER & MIXER RENDERING
====================================================== */
function renderSequencer() {
  document.getElementById('bpmSlider').value = state.bpm;
  document.getElementById('bpmValue').textContent = state.bpm;
  document.getElementById('footerBpm').textContent = state.bpm;
  const g = document.getElementById('sequencerGrid');
  g.innerHTML = state.tracks.map((tr, ti) => `
    <div class="flex items-center gap-2">
      <button onclick="triggerSound('${tr.name}', ${tr.vol})" class="w-24 shrink-0 text-left rounded-lg border border-hairline bg-obsidian hover:border-lime-accent px-2.5 py-2 text-xs font-mono font-medium text-white cursor-pointer">${tr.name}</button>
      <div class="grid grid-cols-16 gap-1 flex-1" style="grid-template-columns: repeat(16, minmax(0, 1fr));">
        ${tr.steps.map((on, si) => `<button data-step="${si}" onclick="toggleStep(${ti},${si})" class="seq-step h-8 rounded border border-hairline ${si % 4 === 0 ? 'bg-elevated' : 'bg-obsidian'} ${on ? 'step-on' : 'hover:border-zinc-500'} transition cursor-pointer"></button>`).join('')}
      </div>
    </div>
  `).join('');

  document.getElementById('mixerConsole').innerHTML = state.tracks.map((tr, ti) => `
    <div class="rounded-xl border border-hairline bg-obsidian p-3 flex flex-col items-center gap-3">
      <div class="w-full flex items-center justify-between">
        <span class="text-xs font-mono font-semibold text-white">${tr.name}</span>
        <span class="text-[10px] font-mono text-lime-accent">${Math.round(tr.vol * 100)}%</span>
      </div>
      <div class="h-32 w-full flex items-center justify-center gap-3">
        <input type="range" min="0" max="100" value="${Math.round(tr.vol * 100)}" oninput="setTrackVol(${ti}, this.value)" class="mixer-fader" />
        <div class="w-2.5 h-24 rounded-full bg-elevated border border-hairline overflow-hidden flex items-end">
          <div id="vu-${ti}" class="w-full bg-lime-accent transition-all duration-100" style="height:10%"></div>
        </div>
      </div>
      <div class="flex gap-1.5 w-full">
        <button onclick="toggleMute(${ti})" class="flex-1 rounded py-1 text-[10px] font-mono font-bold border ${tr.muted ? 'bg-rose-500/20 border-rose-500 text-rose-400' : 'bg-elevated border-hairline text-zinc-400'} cursor-pointer">M</button>
        <button onclick="toggleSolo(${ti})" class="flex-1 rounded py-1 text-[10px] font-mono font-bold border ${tr.solo ? 'bg-lime-accent border-lime-accent text-black' : 'bg-elevated border-hairline text-zinc-400'} cursor-pointer">S</button>
      </div>
    </div>
  `).join('');
}
function toggleStep(ti, si) { state.tracks[ti].steps[si] = state.tracks[ti].steps[si] ? 0 : 1; saveState(); renderSequencer(); }
function setTrackVol(ti, v) { state.tracks[ti].vol = v / 100; saveState(); renderSequencer(); }
function toggleMute(ti) { state.tracks[ti].muted = !state.tracks[ti].muted; saveState(); renderSequencer(); }
function toggleSolo(ti) { state.tracks[ti].solo = !state.tracks[ti].solo; saveState(); renderSequencer(); }
function randomizePattern() { state.tracks.forEach(tr => tr.steps = tr.steps.map(() => Math.random() > 0.72 ? 1 : 0)); saveState(); renderSequencer(); showToast('Generated random drum pattern'); }
function clearPattern() { state.tracks.forEach(tr => tr.steps = tr.steps.map(() => 0)); saveState(); renderSequencer(); showToast('Cleared sequencer grid'); }
function saveCurrentBeatAsSession() {
  const name = `Beat Session (${state.bpm} BPM)`;
  state.sessions.unshift({ id: Date.now(), title: name, chain: 'Acacia 16-Step Synth', tab: 'Active', status: 'Healthy', statusType: 'healthy' });
  saveState(); showToast(`Saved "${name}" to Sessions`);
}

/* ======================================================
   VIEW 3: APPROVALS FULL
====================================================== */
function setApprovalFilter(f) {
  currentApprovalFilter = f;
  document.querySelectorAll('.af-btn').forEach(b => {
    const active = b.dataset.af === f;
    b.className = active ? 'af-btn rounded-md px-3 py-1.5 font-medium bg-elevated text-white border border-hairline' : 'af-btn rounded-md px-3 py-1.5 font-medium text-zinc-400 border border-transparent';
  });
  renderApprovalsFull();
}
function renderApprovalsFull() {
  const items = state.approvals.filter(a => (currentApprovalFilter === 'All' || a.status === currentApprovalFilter) && (!globalQuery || a.title.toLowerCase().includes(globalQuery)));
  document.getElementById('approvalsFullList').innerHTML = items.length ? items.map(a => `
    <div class="rounded-2xl border border-hairline bg-panel p-4 space-y-3">
      <div class="flex items-start justify-between">
        <div><span class="text-[10px] font-mono text-zinc-500">${a.id} · ${a.age} ago</span><div class="text-sm font-semibold text-white mt-0.5">${a.title}</div><div class="text-xs text-zinc-400">${a.meta}</div></div>
        <span class="rounded-full px-2 py-0.5 text-[10px] font-mono font-bold ${a.status === 'Pending' ? 'bg-lime-accent text-black' : a.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}">${a.status}</span>
      </div>
      ${a.status === 'Pending' ? `<div class="flex gap-2">
        <button onclick="resolveApproval('${a.id}','Approved')" class="rounded-full bg-white hover:bg-lime-accent px-4 py-1.5 text-xs font-semibold text-black cursor-pointer">Approve</button>
        <button onclick="resolveApproval('${a.id}','Declined')" class="rounded-full border border-hairline bg-obsidian px-4 py-1.5 text-xs text-zinc-300 hover:text-rose-400 cursor-pointer">Decline</button>
      </div>` : ''}
    </div>
  `).join('') : `<div class="col-span-full py-10 text-center text-xs text-zinc-500">No requests matching filter.</div>`;
}
function resolveApproval(id, status) {
  const a = state.approvals.find(x => x.id === id);
  if (a) { a.status = status; state.history.unshift({ id: 'RUN-' + Math.floor(100 + Math.random()*899), job: `${id} (${status})`, format: 'Workflow', duration: '0.4s', status: status === 'Approved' ? 'Success' : 'Declined', time: new Date().toTimeString().slice(0,5) }); }
  saveState(); renderAll(); showToast(`${id} marked ${status}`);
}
function batchApproveAll() {
  state.approvals.forEach(a => { if (a.status === 'Pending') a.status = 'Approved'; });
  saveState(); renderAll(); showToast('All pending requests approved');
}

/* ======================================================
   VIEW 4: RUN HISTORY + CSV
====================================================== */
function renderHistory() {
  const rows = state.history.filter(h => !globalQuery || h.job.toLowerCase().includes(globalQuery));
  document.getElementById('historyTableBody').innerHTML = rows.map(h => `
    <tr class="hover:bg-elevated/40">
      <td class="py-3 pr-4 font-medium text-white">${h.job}</td>
      <td class="py-3 pr-4 font-mono text-zinc-400">${h.format}</td>
      <td class="py-3 pr-4 font-mono text-zinc-400">${h.duration}</td>
      <td class="py-3 pr-4"><span class="rounded-full px-2 py-0.5 text-[10px] font-mono ${h.status === 'Success' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'}">${h.status}</span></td>
      <td class="py-3 pr-4 font-mono text-zinc-500">${h.time}</td>
      <td class="py-3 text-right"><button onclick="rerunJob('${h.job}')" class="rounded border border-hairline bg-elevated hover:border-lime-accent px-2.5 py-1 text-[10px] font-mono text-zinc-200 cursor-pointer">Re-run</button></td>
    </tr>
  `).join('');
}
function rerunJob(job) {
  state.history.unshift({ id: 'RUN-' + Math.floor(100 + Math.random()*899), job, format: 'WAV 24-bit', duration: '3.2s', status: 'Success', time: new Date().toTimeString().slice(0,5) });
  saveState(); renderHistory(); showToast(`Re-ran export: ${job}`);
}
function exportHistoryCSV() {
  const csv = 'ID,Job,Format,Duration,Status,Time\n' + state.history.map(h => `${h.id},"${h.job}",${h.format},${h.duration},${h.status},${h.time}`).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'acacia-music-studio-report.csv'; a.click();
  URL.revokeObjectURL(url); showToast('Downloaded acacia-music-studio-report.csv');
}

/* ======================================================
   VIEW 5: MASTERING RACK
====================================================== */
function renderMastering() {
  document.getElementById('masteringChainCards').innerHTML = state.masteringChain.map((m, i) => `
    <div class="rounded-xl border ${m.on ? 'border-lime-accent/50 bg-elevated/80' : 'border-hairline bg-obsidian'} p-4 space-y-2 transition">
      <div class="flex items-center justify-between">
        <span class="text-xs font-semibold text-white">${m.name}</span>
        <button onclick="toggleMasterUnit(${i})" class="rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold ${m.on ? 'bg-lime-accent text-black' : 'bg-elevated border border-hairline text-zinc-400'} cursor-pointer">${m.on ? 'ON' : 'BYPASS'}</button>
      </div>
      <p class="text-[11px] font-mono text-zinc-500">${m.desc}</p>
    </div>
  `).join('');
}
function toggleMasterUnit(i) { state.masteringChain[i].on = !state.masteringChain[i].on; saveState(); renderMastering(); }
function setMasterPreset(lufs) {
  document.getElementById('lufsReadout').textContent = `${lufs}.0 LUFS · True Peak -1.0 dBTP`;
  document.getElementById('lufsBar').style.width = lufs === '-8' ? '92%' : (lufs === '-14' ? '72%' : '58%');
  showToast(`Target loudness set to ${lufs} LUFS`);
}
function renderMaster() {
  const lufs = document.getElementById('masterPreset').value;
  state.history.unshift({ id: 'RUN-' + Math.floor(100 + Math.random()*899), job: `Master Export (${lufs} LUFS)`, format: 'WAV 24-bit', duration: '6.8s', status: 'Success', time: new Date().toTimeString().slice(0,5) });
  saveState(); showToast(`Master rendered at ${lufs} LUFS & logged`);
}

/* ======================================================
   VIEW 6: BOOKING & CALENDAR
====================================================== */
function renderBookings() {
  document.getElementById('bookingsList').innerHTML = state.bookings.map(b => `
    <div class="rounded-xl border border-hairline bg-obsidian p-3.5 flex flex-wrap items-center justify-between gap-2">
      <div><div class="text-xs font-semibold text-white">${b.client}</div><div class="text-[11px] font-mono text-zinc-500">${b.room} · ${b.date} · ${b.hours}h</div></div>
      <div class="flex items-center gap-2">
        <span class="font-mono text-xs font-bold text-lime-accent">KSh ${b.total.toLocaleString()}</span>
        <span class="rounded-full px-2.5 py-0.5 text-[10px] font-mono ${b.payment.includes('Paid') ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'}">${b.payment}</span>
      </div>
    </div>
  `).join('');
}
function addBooking(e) {
  e.preventDefault();
  const hrs = Number(document.getElementById('bkHours').value);
  state.bookings.unshift({
    id: Date.now(), client: document.getElementById('bkClient').value, room: document.getElementById('bkRoom').value,
    date: document.getElementById('bkDate').value, hours: hrs, payment: document.getElementById('bkPayment').value, total: hrs * 3500
  });
  saveState(); renderBookings(); e.target.reset(); showToast('Studio booking confirmed');
}

/* ======================================================
   VIEW 7: ARTISTS & ROYALTY SPLITS
====================================================== */
function renderArtists() {
  document.getElementById('artistsList').innerHTML = state.artists.map(a => `
    <div class="rounded-xl border border-hairline bg-obsidian p-3.5 flex items-center justify-between">
      <div><div class="text-xs font-semibold text-white">${a.name}</div><div class="text-[11px] font-mono text-zinc-500">${a.role} · ${a.tracks} active tracks</div></div>
      <span class="rounded-full bg-elevated border border-hairline px-2.5 py-0.5 text-[10px] font-mono text-lime-accent">${a.split}% Split</span>
    </div>
  `).join('');

  const total = state.artists.reduce((s, a) => s + a.split, 0);
  const badge = document.getElementById('splitTotalBadge');
  badge.textContent = `Total: ${total}%`;
  badge.className = `rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold ${total === 100 ? 'bg-lime-accent text-black' : 'bg-rose-500 text-white'}`;

  document.getElementById('splitSliders').innerHTML = state.artists.map((a, i) => `
    <div class="space-y-1">
      <div class="flex justify-between"><span>${a.name}</span><span class="font-mono text-lime-accent">${a.split}%</span></div>
      <input type="range" min="0" max="100" value="${a.split}" oninput="updateSplit(${i}, this.value)" class="studio-slider w-full" />
    </div>
  `).join('');
}
function updateSplit(i, v) { state.artists[i].split = Number(v); saveState(); renderArtists(); }

/* ======================================================
   VIEW 8: SOUND LIBRARY
====================================================== */
const soundSamples = [
  { name: 'Kick', cat: 'Drums', tag: 'Analog 909' },
  { name: 'Snare', cat: 'Drums', tag: 'Tight Room' },
  { name: 'Hi-Hat', cat: 'Drums', tag: 'Closed Crisp' },
  { name: 'Clap', cat: 'Drums', tag: 'Layered 808' },
  { name: '808 Bass', cat: 'Bass', tag: 'Glide C1' },
  { name: '808 Sub', cat: 'Bass', tag: 'Deep Punch' },
  { name: 'Synth Stab', cat: 'Synth', tag: 'Dark Saw' },
  { name: 'Lead Pluck', cat: 'Synth', tag: 'Fm Bell' }
];
function renderSoundLibrary() {
  document.getElementById('soundLibraryGrid').innerHTML = soundSamples.map(s => `
    <button onclick="triggerSound('${s.name}', 0.85); showToast('Previewed: ${s.name}');" class="rounded-xl border border-hairline bg-obsidian hover:border-lime-accent p-4 text-left transition cursor-pointer group">
      <div class="flex items-center justify-between"><span class="text-[10px] font-mono text-zinc-500">${s.cat}</span><span class="text-lime-accent text-xs opacity-60 group-hover:opacity-100">▶</span></div>
      <div class="text-sm font-semibold text-white mt-2">${s.name}</div>
      <div class="text-[11px] font-mono text-zinc-500 mt-0.5">${s.tag}</div>
    </button>
  `).join('');
}

/* ======================================================
   VIEW 9: GEAR & MAINTENANCE
====================================================== */
function renderGear() {
  document.getElementById('gearList').innerHTML = state.gear.map((g, i) => `
    <div class="flex items-center justify-between py-3">
      <div><div class="text-xs font-semibold text-white">${g.name}</div><div class="text-[11px] font-mono text-zinc-500">${g.category}</div></div>
      <button onclick="cycleGearStatus(${i})" class="rounded-full px-3 py-1 text-[10px] font-mono font-bold cursor-pointer ${g.status === 'Operational' ? 'bg-emerald-500/15 text-emerald-400' : g.status === 'In Use' ? 'bg-lime-accent text-black' : 'bg-rose-500/15 text-rose-400'}">${g.status}</button>
    </div>
  `).join('');
}
function cycleGearStatus(i) {
  const order = ['Operational', 'In Use', 'Maintenance'];
  const idx = order.indexOf(state.gear[i].status);
  state.gear[i].status = order[(idx + 1) % order.length];
  saveState(); renderGear(); showToast(`${state.gear[i].name}: ${state.gear[i].status}`);
}

/* ======================================================
   MODALS & KEYBOARD SHORTCUTS
====================================================== */
function openNewSessionModal() { document.getElementById('newSessionModal').classList.remove('hidden'); document.getElementById('newSessionModal').classList.add('flex'); }
function openNewApprovalModal() { document.getElementById('newApprovalModal').classList.remove('hidden'); document.getElementById('newApprovalModal').classList.add('flex'); }
function closeModals() {
  ['newSessionModal', 'newApprovalModal', 'commandPalette'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.classList.add('hidden'); el.classList.remove('flex'); }
  });
}
function openCommandPalette() {
  const el = document.getElementById('commandPalette');
  el.classList.remove('hidden'); el.classList.add('flex');
  const inp = document.getElementById('cmdInput'); inp.value = '';
  renderCommandList('');
  setTimeout(() => inp.focus(), 40);
}
const commands = [
  { label: 'Go to Overview', run: () => navigate('Overview') },
  { label: 'Go to Sessions / DAW', run: () => navigate('Sessions') },
  { label: 'Go to Piano / Synth Keyboard', run: () => navigate('Synth') },
  { label: 'Go to Finances & M-Pesa', run: () => navigate('Finances') },
  { label: 'Go to Mastering Rack', run: () => navigate('Mastering') },
  { label: 'Go to Booking & Calendar', run: () => navigate('Booking') },
  { label: 'Go to Approvals', run: () => navigate('Approvals') },
  { label: 'Go to Run History', run: () => navigate('Run History') },
  { label: 'Go to Sound Library', run: () => navigate('Sound Library') },
  { label: 'Go to Gear & Maintenance', run: () => navigate('Gear') },
  { label: 'Go to Vocal Booth & Lyrics', run: () => navigate('Recorder') },
  { label: 'Toggle Light / Dark Mode', run: () => toggleTheme() },
  { label: 'Randomize Drum Pattern', run: () => randomizePattern() },
  { label: 'New Studio Session', run: () => openNewSessionModal() },
  { label: 'Export JSON Backup', run: () => exportBackupJSON() }
];
function renderCommandList(q) {
  const filtered = commands.filter(c => c.label.toLowerCase().includes(q.toLowerCase()));
  document.getElementById('cmdList').innerHTML = filtered.map((c, i) => `
    <button onclick="runCommand(${commands.indexOf(c)})" class="w-full text-left rounded-lg px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-elevated hover:text-lime-accent transition cursor-pointer">${c.label}</button>
  `).join('') || `<div class="p-3 text-xs text-zinc-500 text-center">No matching commands</div>`;
}
function runCommand(idx) { closeModals(); commands[idx]?.run(); }

/* ======================================================
   LIVE PIANO / SYNTH KEYBOARD (C3–B4)
====================================================== */
const synthSettings = { wave: 'sawtooth', attack: 0.02, release: 0.35, reverb: true, recording: false };
const pianoNotes = [
  { note: 'C3', freq: 130.81, black: false, key: 'a' }, { note: 'C#3', freq: 138.59, black: true, key: 'w' },
  { note: 'D3', freq: 146.83, black: false, key: 's' }, { note: 'D#3', freq: 155.56, black: true, key: 'e' },
  { note: 'E3', freq: 164.81, black: false, key: 'd' }, { note: 'F3', freq: 174.61, black: false, key: 'f' },
  { note: 'F#3', freq: 185.00, black: true, key: 't' }, { note: 'G3', freq: 196.00, black: false, key: 'g' },
  { note: 'G#3', freq: 207.65, black: true, key: 'y' }, { note: 'A3', freq: 220.00, black: false, key: 'h' },
  { note: 'A#3', freq: 233.08, black: true, key: 'u' }, { note: 'B3', freq: 246.94, black: false, key: 'j' },
  { note: 'C4', freq: 261.63, black: false, key: 'k' }, { note: 'C#4', freq: 277.18, black: true },
  { note: 'D4', freq: 293.66, black: false }, { note: 'D#4', freq: 311.13, black: true },
  { note: 'E4', freq: 329.63, black: false }, { note: 'F4', freq: 349.23, black: false },
  { note: 'F#4', freq: 369.99, black: true }, { note: 'G4', freq: 392.00, black: false },
  { note: 'G#4', freq: 415.30, black: true }, { note: 'A4', freq: 440.00, black: false },
  { note: 'A#4', freq: 466.16, black: true }, { note: 'B4', freq: 493.88, black: false }
];
function renderPiano() {
  const el = document.getElementById('pianoKeyboard');
  if (!el) return;
  el.innerHTML = pianoNotes.map(n => `
    <button data-note="${n.note}" onmousedown="playSynthNote(${n.freq},'${n.note}')" ontouchstart="event.preventDefault();playSynthNote(${n.freq},'${n.note}')"
      class="${n.black ? 'piano-key-black -mx-2.5 h-24 w-6 sm:w-7 rounded-b-md text-[9px]' : 'piano-key-white flex-1 h-full rounded-b-lg text-[10px]'} flex flex-col justify-end items-center pb-2 font-mono font-semibold cursor-pointer">
      ${n.key ? `<span class="opacity-60">${n.key.toUpperCase()}</span>` : ''}
      <span>${n.note}</span>
    </button>
  `).join('');
}
function playSynthNote(freq, label) {
  ensureAudio();
  const t = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = synthSettings.wave;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.001, t);
  gain.gain.linearRampToValueAtTime(0.32, t + synthSettings.attack);
  gain.gain.exponentialRampToValueAtTime(0.001, t + synthSettings.attack + synthSettings.release + (synthSettings.reverb ? 0.25 : 0));
  osc.connect(gain); gain.connect(masterGain);
  osc.start(t); osc.stop(t + synthSettings.attack + synthSettings.release + 0.3);
  const btn = document.querySelector(`[data-note="${label}"]`);
  if (btn) { btn.classList.add('active'); setTimeout(() => btn.classList.remove('active'), 160); }
  if (synthSettings.recording) {
    const idx = currentStep % 16;
    state.tracks[4].steps[idx] = 1;
    saveState();
    showToast(`Recorded ${label} to Step ${idx + 1} (808 Bass)`);
  }
}
function toggleSynthReverb() {
  synthSettings.reverb = !synthSettings.reverb;
  const btn = document.getElementById('reverbToggleBtn');
  btn.textContent = `REVERB: ${synthSettings.reverb ? 'ON' : 'OFF'}`;
  btn.className = synthSettings.reverb
    ? 'w-full rounded-lg border border-lime-accent/50 bg-lime-accent/15 px-3 py-1.5 text-xs font-mono font-bold text-lime-accent cursor-pointer'
    : 'w-full rounded-lg border border-hairline bg-elevated px-3 py-1.5 text-xs font-mono font-bold text-zinc-400 cursor-pointer';
}
function toggleSynthRecord() {
  synthSettings.recording = !synthSettings.recording;
  const btn = document.getElementById('synthRecordBtn');
  btn.textContent = synthSettings.recording ? '■ Recording Active...' : '● Record to Pattern';
  btn.className = synthSettings.recording
    ? 'rounded-full border border-rose-500 bg-rose-500/20 px-3.5 py-1.5 text-xs font-semibold text-rose-400 cursor-pointer animate-pulse'
    : 'rounded-full border border-hairline bg-elevated hover:border-rose-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-200 transition cursor-pointer';
}

/* ======================================================
   REAL-TIME AUDIO VISUALIZER
====================================================== */
let vizRunning = false;
function startVisualizerLoop() {
  if (vizRunning || !analyserNode) return;
  vizRunning = true;
  const bufLen = analyserNode.frequencyBinCount;
  const freqData = new Uint8Array(bufLen);
  const timeData = new Uint8Array(bufLen);
  const draw = () => {
    requestAnimationFrame(draw);
    analyserNode.getByteFrequencyData(freqData);
    analyserNode.getByteTimeDomainData(timeData);
    const isDark = document.documentElement.classList.contains('dark');
    const accent = isDark ? '#d4f642' : '#65a30d';

    // Main visualizer canvas
    const c = document.getElementById('visualizerCanvas');
    if (c && c.offsetParent !== null) {
      const ctx = c.getContext('2d');
      c.width = c.clientWidth; c.height = c.clientHeight;
      ctx.clearRect(0, 0, c.width, c.height);
      const barW = (c.width / bufLen) * 1.8;
      for (let i = 0; i < bufLen; i++) {
        const h = (freqData[i] / 255) * (c.height * 0.85);
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.75;
        ctx.fillRect(i * (barW + 2), c.height - h, barW, h);
      }
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = isDark ? '#f4f4f5' : '#0f172a';
      const slice = c.width / bufLen;
      for (let i = 0; i < bufLen; i++) {
        const y = (timeData[i] / 128) * (c.height / 2);
        i === 0 ? ctx.moveTo(0, y) : ctx.lineTo(i * slice, y);
      }
      ctx.stroke();
    }

    // Mini playbar visualizer
    const mc = document.getElementById('miniVisualizer');
    if (mc) {
      const mctx = mc.getContext('2d');
      mctx.clearRect(0, 0, mc.width, mc.height);
      const step = Math.floor(bufLen / 16);
      for (let i = 0; i < 16; i++) {
        const val = freqData[i * step] / 255;
        const h = Math.max(2, val * mc.height);
        mctx.fillStyle = accent;
        mctx.fillRect(i * 5.6, mc.height - h, 4, h);
      }
    }
  };
  draw();
}

/* ======================================================
   FINANCES & M-PESA INVOICING
====================================================== */
function renderFinances() {
  const invs = state.invoices || [];
  const paid = invs.filter(i => i.status === 'Paid').reduce((s, i) => s + Number(i.amount), 0);
  const pending = invs.filter(i => i.status === 'Pending').reduce((s, i) => s + Number(i.amount), 0);
  const exp = state.expenses || 0;
  document.getElementById('finRevenue').textContent = `KSh ${paid.toLocaleString()}`;
  document.getElementById('finPending').textContent = `KSh ${pending.toLocaleString()}`;
  document.getElementById('finExpenses').textContent = `KSh ${exp.toLocaleString()}`;
  document.getElementById('finNet').textContent = `KSh ${(paid - exp).toLocaleString()}`;

  document.getElementById('invoicesTableBody').innerHTML = invs.map((inv, idx) => `
    <tr class="hover:bg-elevated/40">
      <td class="py-2.5 pr-3 font-medium text-white">${inv.client}</td>
      <td class="py-2.5 pr-3 text-zinc-400">${inv.service}</td>
      <td class="py-2.5 pr-3 font-mono text-zinc-400">${inv.code || '—'}</td>
      <td class="py-2.5 pr-3 font-mono font-bold text-white">KSh ${Number(inv.amount).toLocaleString()}</td>
      <td class="py-2.5 text-right">
        <button onclick="toggleInvoiceStatus(${idx})" class="rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold cursor-pointer ${inv.status === 'Paid' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'}">${inv.status}</button>
      </td>
    </tr>
  `).join('');
}
function addInvoice(e) {
  e.preventDefault();
  state.invoices.unshift({
    id: 'INV-' + Math.floor(410 + Math.random()*500),
    client: document.getElementById('invClient').value,
    service: document.getElementById('invService').value,
    amount: Number(document.getElementById('invAmount').value),
    status: document.getElementById('invStatus').value,
    code: (document.getElementById('invCode').value || '').toUpperCase()
  });
  saveState(); renderFinances(); e.target.reset(); showToast('Invoice added to ledger');
}
function toggleInvoiceStatus(idx) {
  state.invoices[idx].status = state.invoices[idx].status === 'Paid' ? 'Pending' : 'Paid';
  saveState(); renderFinances(); showToast('Invoice status updated');
}
function exportFinancesCSV() {
  const csv = 'ID,Client,Service,M-Pesa Code,Amount (KSh),Status\n' + state.invoices.map(i => `${i.id},"${i.client}","${i.service}",${i.code || ''},${i.amount},${i.status}`).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'acacia-music-studio-finances.csv'; a.click();
  URL.revokeObjectURL(url); showToast('Exported acacia-music-studio-finances.csv');
}

/* ======================================================
   VOCAL RECORDER & LYRICS PAD
====================================================== */
let mediaRecorder = null;
let recChunks = [];
let recInterval = null;
let recSeconds = 0;
const vocalTakes = [];

async function startVocalRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recChunks = [];
    recSeconds = 0;
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = e => { if (e.data.size > 0) recChunks.push(e.data); };
    mediaRecorder.onstop = () => {
      const blob = new Blob(recChunks, { type: 'audio/webm' });
      const url = URL.createObjectURL(blob);
      const name = `Vocal Take #${vocalTakes.length + 1}`;
      vocalTakes.unshift({ name, url, duration: formatRecTime(recSeconds) });
      renderRecordings();
      stream.getTracks().forEach(t => t.stop());
      showToast(`Saved ${name}`);
    };
    mediaRecorder.start();
    document.getElementById('recStartBtn').disabled = true;
    document.getElementById('recStopBtn').disabled = false;
    document.getElementById('recTimer').textContent = '00:00';
    recInterval = setInterval(() => {
      recSeconds++;
      document.getElementById('recTimer').textContent = formatRecTime(recSeconds);
    }, 1000);
    showToast('Recording vocal take...');
  } catch {
    showToast('Microphone access denied or unavailable');
  }
}

function stopVocalRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
  clearInterval(recInterval);
  document.getElementById('recStartBtn').disabled = false;
  document.getElementById('recStopBtn').disabled = true;
}

function formatRecTime(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

function renderRecordings() {
  const el = document.getElementById('recordingsList');
  if (!el || !vocalTakes.length) return;
  el.innerHTML = vocalTakes.map(t => `
    <div class="rounded-xl border border-hairline bg-obsidian p-3 space-y-2">
      <div class="flex items-center justify-between text-xs">
        <span class="font-semibold text-white">${t.name}</span>
        <span class="font-mono text-[10px] text-lime-accent">${t.duration}</span>
      </div>
      <audio controls src="${t.url}" class="w-full h-8"></audio>
      <a href="${t.url}" download="${t.name.toLowerCase().replace(/\s+/g,'-')}.webm" class="inline-block text-[10px] font-mono text-zinc-400 hover:text-lime-accent">↓ Download take</a>
    </div>
  `).join('');
}

function saveLyrics(val) {
  localStorage.setItem('mustich_lyrics_pad', val);
}

function copyLyricsToClipboard() {
  const el = document.getElementById('lyricsPad');
  if (!el) return;
  el.select();
  document.execCommand('copy');
  showToast('Lyrics copied to clipboard');
}

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCommandPalette(); return; }
  if (e.key === 'Escape') closeModals();
  if (e.code === 'Space' && !['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault(); toggleSequencer(); return;
  }
  if (!['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    const mapped = pianoNotes.find(n => n.key && n.key === e.key.toLowerCase());
    if (mapped) playSynthNote(mapped.freq, mapped.note);
  }
});

function renderAll() {
  updateSidebarCounts();
  renderOverview();
  renderSequencer();
  renderApprovalsFull();
  renderHistory();
  renderMastering();
  renderBookings();
  renderArtists();
  renderSoundLibrary();
  renderGear();
  renderPiano();
  renderFinances();
  const lp = document.getElementById('lyricsPad');
  if (lp && !lp.value) lp.value = localStorage.getItem('mustich_lyrics_pad') || '';
}
function createSession(e) {
  e.preventDefault();
  state.sessions.unshift({ id: Date.now(), title: document.getElementById('nsTitle').value, chain: document.getElementById('nsChain').value, tab: document.getElementById('nsTab').value, status: 'Healthy', statusType: 'healthy' });
  saveState(); closeModals(); e.target.reset(); renderAll(); showToast('New studio session created');
}
function createApproval(e) {
  e.preventDefault();
  state.approvals.unshift({ id: 'AP-' + Math.floor(230 + Math.random()*700), title: document.getElementById('naTitle').value, meta: document.getElementById('naMeta').value, age: 'Just now', status: 'Pending' });
  saveState(); closeModals(); e.target.reset(); renderAll(); showToast('Approval request submitted');
}

initAppearance();
renderAll();

/* ======================================================
   SUPABASE: the one shared Acacia project (same as all the other apps).
   Public client values only; never put a service-role key here.
   Tables are prefixed mst_ so they never collide with other apps.
====================================================== */
const SB_URL = 'https://dvyboakfwecqnjqjczur.supabase.co';
const SB_KEY = 'sb_publishable__bL-cHZPo4AejqQXtf0HTg_x5TjXPDe';
const sb = supabase.createClient(SB_URL, SB_KEY, { auth: { storageKey: 'mustich-studio-auth' } });

let authMode = 'in';
let currentUser = null;
let pushTimer = null;
let cloudReady = false;

function setAuthMode(mode) {
  authMode = mode;
  const up = mode === 'up';
  document.getElementById('signupFields').classList.toggle('hidden', !up);
  document.getElementById('authTitle').textContent = up ? 'Create account' : 'Login';
  document.getElementById('authSubmit').textContent = up ? 'Create account' : 'Login';
  document.getElementById('authSwitch').textContent = up ? 'Have an account? Login' : 'New here? Create an account';
  document.getElementById('loginPassword').autocomplete = up ? 'new-password' : 'current-password';
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const btn = document.getElementById('authSubmit');
  btn.disabled = true;
  let res;
  try {
    if (authMode === 'up') {
      const name = document.getElementById('loginName').value.trim();
      if (!name) { showToast('Please enter your full name'); return; }
      res = await sb.auth.signUp({ email, password, options: { data: {
        full_name: name,
        studio_name: document.getElementById('loginStudio').value.trim(),
        mst_role: document.getElementById('loginRole').value } } });
    } else {
      res = await sb.auth.signInWithPassword({ email, password });
    }
    if (res.error) { showToast(res.error.message); return; }
    if (!res.data.session) { showToast('Check your email to confirm your account, then log in.'); return; }
    await startSession(res.data.session.user, true);
  } finally { btn.disabled = false; }
}

async function forgotPassword() {
  const email = document.getElementById('loginEmail').value.trim();
  if (!email) { showToast('Type your email first'); return; }
  const { error } = await sb.auth.resetPasswordForEmail(email);
  showToast(error ? error.message : 'Password reset link sent to your email');
}

async function signOut() {
  await sb.auth.signOut();
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  location.reload();
}

async function startSession(user, fresh) {
  currentUser = user;
  const m = user.user_metadata || {};
  const name = m.full_name || (user.email || '').split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Studio User';
  updateSidebarUser(name, m.mst_role || 'Lead Engineer');
  dismissLoginGate(true);
  await pullCloudState();
  if (fresh) showToast(`Welcome back, ${name}`);
}

/* ---------- cloud sync of the studio state ---------- */
async function pullCloudState() {
  try {
    const { data, error } = await sb.from('mst_studio_state').select('state').eq('user_id', currentUser.id).maybeSingle();
    if (error) throw error;
    if (data && data.state && typeof data.state === 'object' && Object.keys(data.state).length) {
      state = data.state;
      if (!state.invoices) state.invoices = JSON.parse(JSON.stringify(DEFAULT_STATE.invoices));
      if (typeof state.expenses !== 'number') state.expenses = DEFAULT_STATE.expenses;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderAll();
    } else {
      await pushCloudState();
    }
    cloudReady = true;
  } catch (err) {
    cloudReady = false;
    showToast('Cloud sync unavailable — working offline on this device');
  }
}

function queueCloudPush() {
  if (!currentUser || !cloudReady) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(pushCloudState, 1200);
}

async function pushCloudState() {
  if (!currentUser) return;
  const { error } = await sb.from('mst_studio_state').upsert({
    user_id: currentUser.id, state, updated_at: new Date().toISOString() });
  if (error) console.warn('Studio sync failed', error.message);
}

window.addEventListener('online', () => { if (currentUser) { cloudReady = true; pushCloudState(); } });

/* ---------- login gate UI ---------- */
function updateSidebarUser(name, role) {
  const nameEl = document.getElementById('sidebarUserName');
  const roleEl = document.getElementById('sidebarUserRole');
  const initEl = document.getElementById('sidebarUserInitials');
  if (nameEl) nameEl.textContent = name;
  if (roleEl) roleEl.textContent = role;
  if (initEl) {
    const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    initEl.textContent = initials || 'MS';
  }
}

function dismissLoginGate(force) {
  if (!force && !currentUser) { showToast('Sign in to open the studio'); return; }
  const gate = document.getElementById('loginGate');
  if (gate) gate.classList.add('hidden');
}

function openLoginGate() {
  const gate = document.getElementById('loginGate');
  if (gate) gate.classList.remove('hidden');
}

async function initAuth() {
  const { data: { session } } = await sb.auth.getSession();
  if (session) startSession(session.user, false); else openLoginGate();
}

/* ---------- installable app (PWA) ---------- */
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); installEvt = e;
  document.getElementById('install-btn').classList.remove('hidden');
});
document.addEventListener('click', async e => {
  if (e.target.id !== 'install-btn' || !installEvt) return;
  installEvt.prompt(); await installEvt.userChoice; installEvt = null; e.target.classList.add('hidden');
});
window.addEventListener('appinstalled', () => document.getElementById('install-btn').classList.add('hidden'));
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});

initAuth();
