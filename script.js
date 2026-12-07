/* =========================================================
   Jelajah Organ Tubuh — game edukasi IPA kelas V SD
   ========================================================= */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     DATA ORGAN
     shape = isi SVG dengan viewBox 0 0 160 130
     --------------------------------------------------------- */
  const ORGANS = {
    heart: {
      name: 'Jantung',
      system: 'Peredaran darah',
      loc: 'Rongga dada, agak ke kiri',
      fn: 'Memompa darah ke seluruh tubuh.',
      fact: 'Jantung kira-kira sebesar kepalan tanganmu dan berdetak sekitar 100.000 kali setiap hari.',
      shape: '<path d="M80 112C61 95 22 69 31 42C39 16 67 23 80 43C94 17 123 20 131 45C140 76 100 102 80 112Z" fill="#e85e70" stroke="#a92f4c" stroke-width="5"/><path d="M80 42C67 56 67 73 80 88C93 73 98 55 88 40" fill="none" stroke="#ffb0b7" stroke-width="6" stroke-linecap="round"/>'
    },
    lungs: {
      name: 'Paru-paru',
      system: 'Pernapasan',
      loc: 'Rongga dada, kanan dan kiri',
      fn: 'Membantu kita bernapas dan bertukar oksigen serta karbon dioksida.',
      fact: 'Paru-paru kiri sedikit lebih kecil dari paru-paru kanan karena harus berbagi tempat dengan jantung.',
      shape: '<path d="M77 15L77 65Q55 43 40 57Q19 78 27 108Q33 129 56 116Q75 105 73 80Z" fill="#f39bb2" stroke="#b64f78" stroke-width="4"/><path d="M83 15L83 65Q105 43 120 57Q141 78 133 108Q127 129 104 116Q85 105 87 80Z" fill="#f39bb2" stroke="#b64f78" stroke-width="4"/><path d="M80 8V60M80 46L56 74M80 46L104 74" stroke="#d66b91" stroke-width="7" fill="none" stroke-linecap="round"/>'
    },
    stomach: {
      name: 'Lambung',
      system: 'Pencernaan',
      loc: 'Perut bagian kiri atas',
      fn: 'Mengaduk dan mencerna makanan dengan bantuan asam serta enzim.',
      fact: 'Lambung bisa mengembang saat kita makan, lalu mengecil lagi ketika kosong.',
      shape: '<path d="M72 12L72 49Q72 67 52 69Q23 72 29 101Q37 128 76 116Q123 104 119 73Q116 51 94 53Q83 52 87 12Z" fill="#f39a83" stroke="#b94d55" stroke-width="5" stroke-linejoin="round"/><path d="M48 91Q67 106 98 83" fill="none" stroke="#ffd9c9" stroke-width="5" stroke-linecap="round"/>'
    },
    brain: {
      name: 'Otak',
      system: 'Saraf',
      loc: 'Di dalam tengkorak kepala',
      fn: 'Mengatur pikiran, ingatan, gerakan, dan kerja tubuh.',
      fact: 'Otak dilindungi tulang tengkorak yang keras, seperti helm alami.',
      shape: '<path d="M79 25Q62 8 48 24Q25 18 27 43Q9 58 29 75Q20 100 48 105Q64 122 80 104Q98 122 113 104Q141 100 131 75Q151 57 132 42Q135 18 111 23Q95 8 80 25Z" fill="#e7a3bb" stroke="#a85f82" stroke-width="5"/><path d="M80 24V107M47 38Q65 40 61 57M109 36Q92 44 100 59M35 77Q58 68 63 88M125 77Q102 69 97 88" fill="none" stroke="#fff0f5" stroke-width="5" stroke-linecap="round"/>'
    },
    kidney: {
      name: 'Ginjal',
      system: 'Ekskresi',
      loc: 'Pinggang bagian belakang, kanan dan kiri',
      fn: 'Menyaring darah dan membantu membentuk urine.',
      fact: 'Kita punya dua ginjal yang bentuknya mirip kacang merah.',
      shape: '<path d="M58 15C23 8 20 48 31 82Q45 120 75 93Q89 72 68 63Q92 44 76 25Q68 17 58 15Z" fill="#ad79c9" stroke="#70418d" stroke-width="5"/><path d="M102 15C137 8 140 48 129 82Q115 120 85 93Q71 72 92 63Q68 44 84 25Q92 17 102 15Z" fill="#c18cda" stroke="#70418d" stroke-width="5"/><path d="M74 88Q78 106 72 124M86 88Q82 106 88 124" fill="none" stroke="#e8bd55" stroke-width="5" stroke-linecap="round"/>'
    },
    intestine: {
      name: 'Usus halus',
      system: 'Pencernaan',
      loc: 'Rongga perut, di bawah lambung',
      fn: 'Menyerap sari-sari makanan untuk digunakan tubuh.',
      fact: 'Usus halus panjangnya sekitar 6 meter, tetapi tergulung rapi di dalam perut.',
      shape: '<rect x="28" y="14" width="104" height="102" rx="20" fill="none" stroke="#df8a70" stroke-width="14"/><path d="M48 35Q108 20 111 44Q115 66 50 57Q31 57 43 78Q57 98 108 80Q126 73 108 102Q91 119 49 98" fill="none" stroke="#ffbd9e" stroke-width="10" stroke-linecap="round"/>'
    },
    liver: {
      name: 'Hati',
      system: 'Pencernaan & ekskresi',
      loc: 'Perut bagian kanan atas',
      fn: 'Mengolah zat makanan, menyimpan energi, dan membantu menetralkan zat berbahaya.',
      fact: 'Hati adalah organ dalam terbesar di tubuh manusia.',
      shape: '<path d="M22 49Q31 22 76 27Q113 10 139 43Q149 65 128 88Q102 111 61 99Q23 99 22 75Z" fill="#a85d43" stroke="#70402f" stroke-width="5"/><path d="M82 34Q77 58 93 91" stroke="#d58b68" stroke-width="5" fill="none" stroke-linecap="round"/>'
    },
    skin: {
      name: 'Kulit',
      system: 'Ekskresi & indra peraba',
      loc: 'Menutupi seluruh permukaan tubuh',
      fn: 'Melindungi tubuh dari kuman, benturan, dan membantu mengatur suhu.',
      fact: 'Kulit adalah organ terbesar di tubuh. Keringat yang keluar dari kulit membantu mendinginkan tubuh.',
      shape: '<rect x="25" y="24" width="110" height="82" rx="17" fill="#efb08e" stroke="#bd7657" stroke-width="5"/><path d="M30 52Q49 39 68 52T106 52T130 52M30 82Q49 69 68 82T106 82T130 82" fill="none" stroke="#ffe0c9" stroke-width="7"/>'
    }
  };
  const ORGAN_IDS = Object.keys(ORGANS);

  const organSvg = (id, cls = 'organ-svg') =>
    `<svg class="${cls}" viewBox="0 0 160 130" aria-hidden="true" focusable="false">${ORGANS[id].shape}</svg>`;

  /* ---------------------------------------------------------
     FIGUR TUBUH (dipakai di beranda dan level "Pasang Organ")
     --------------------------------------------------------- */
  const BODY_SLOTS = {
    brain: { x: 119, y: 13, w: 62, h: 50 },
    lungs: { x: 100, y: 110, w: 100, h: 84 },
    heart: { x: 146, y: 136, w: 42, h: 36 },
    liver: { x: 102, y: 184, w: 64, h: 48 },
    stomach: { x: 150, y: 182, w: 52, h: 44 },
    intestine: { x: 114, y: 214, w: 72, h: 52 },
    kidney: { x: 108, y: 196, w: 84, h: 60 }
  };
  const LIMBS = 'M104 124 L64 250 M196 124 L236 250 M128 256 L122 372 M172 256 L178 372';
  const TORSO = 'M102 108 Q150 96 198 108 L204 254 Q150 276 96 254 Z';

  function bodySvg({ organs = [], ghost = false, skin = true, hero = false, target = null } = {}) {
    const out = ghost && !skin ? '#8bc6e2' : '#a96d52';
    const fill = ghost && !skin ? '#eef8ff' : '#f5c49e';
    const faceInk = ghost && !skin ? '#8bc6e2' : '#49352f';
    const placed = organs
      .filter((id) => BODY_SLOTS[id])
      .map((id) => {
        const s = BODY_SLOTS[id];
        return `<svg class="body-organ organ-${id}" x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" viewBox="0 0 160 130">${ORGANS[id].shape}</svg>`;
      })
      .join('');
    let marker = '';
    if (target && BODY_SLOTS[target]) {
      const s = BODY_SLOTS[target];
      marker = `<ellipse class="slot-target" cx="${s.x + s.w / 2}" cy="${s.y + s.h / 2}" rx="${s.w / 2 + 4}" ry="${s.h / 2 + 4}"/>`;
    }
    return `<svg class="body-figure${ghost && !skin ? ' is-ghost' : ''}${target === 'skin' ? ' target-skin' : ''}" viewBox="0 0 300 400" role="img" aria-label="Gambar tubuh manusia">
      <g class="body-outline" fill="${out}" stroke="${out}" stroke-linecap="round" stroke-linejoin="round">
        <path d="${LIMBS}" fill="none" stroke-width="34"/>
        <circle cx="150" cy="58" r="44" stroke-width="10"/>
        <rect x="134" y="92" width="32" height="24" stroke-width="10"/>
        <path d="${TORSO}" stroke-width="10"/>
      </g>
      <g class="body-fill" fill="${fill}" stroke="${fill}" stroke-linecap="round">
        <path d="${LIMBS}" fill="none" stroke-width="24"/>
        <circle cx="150" cy="58" r="44" stroke="none"/>
        <rect x="134" y="92" width="32" height="24" stroke="none"/>
        <path d="${TORSO}" stroke="none"/>
      </g>
      ${hero ? '<path d="M107 50 Q108 6 152 12 Q196 14 195 56 Q176 32 150 36 Q126 37 107 50Z" fill="#754b36"/>' : ''}
      ${hero ? '<path d="M98 250 Q150 272 202 250 L201 300 L158 302 L150 282 L142 302 L99 300Z" fill="#5d8edb" stroke="#345e9e" stroke-width="5" stroke-linejoin="round"/>' : ''}
      <g class="face">
        <circle cx="136" cy="72" r="4" fill="${faceInk}"/><circle cx="164" cy="72" r="4" fill="${faceInk}"/>
        <path d="M139 86 Q150 95 161 86" fill="none" stroke="${ghost && !skin ? faceInk : '#a94f57'}" stroke-width="4" stroke-linecap="round"/>
      </g>
      ${marker}
      ${placed}
    </svg>`;
  }

  /* ---------------------------------------------------------
     LEVEL & TANTANGAN
     --------------------------------------------------------- */
  const LEVELS = [
    { title: 'Kebun Organ', sub: 'Kenali organ', kind: 'tap', icon: '🔎', color: '#e4f4ff',
      instruction: 'Pilih organ yang sesuai dengan petunjuk!',
      badge: 'Penemu Organ Hebat!', tasks: ['heart', 'lungs', 'stomach', 'brain', 'kidney'] },
    { title: 'Misi Penemuan', sub: 'Temukan organ', kind: 'find', icon: '🧭', color: '#fff0d9',
      instruction: 'Temukan organ yang diminta pada papan penjelajahan.',
      badge: 'Mata Elang!', tasks: ['heart', 'lungs', 'stomach', 'intestine', 'kidney'] },
    { title: 'Pasang Organ', sub: 'Seret dan letakkan', kind: 'drag', icon: '🧩', color: '#f1eaff',
      instruction: 'Seret organ ke tempat yang sesuai pada tubuh.',
      badge: 'Ahli Anatomi Cilik!', tasks: ['heart', 'lungs', 'stomach', 'brain', 'skin'] },
    { title: 'Dokter Cilik', sub: 'Cocokkan fungsi', kind: 'match', icon: '🩺', color: '#ffe8ef',
      instruction: 'Pilih fungsi yang benar dari organ yang ditampilkan.',
      badge: 'Dokter Cilik!', tasks: ['kidney', 'intestine', 'liver', 'skin', 'heart'] },
    { title: 'Latihan Napas', sub: 'Interaksi berulang', kind: 'breath', icon: '🌬️', color: '#e6f8ec',
      instruction: 'Klik tombol napas berulang untuk mengisi udara ke paru-paru!',
      badge: 'Jago Mengatur Napas!', tasks: ['lungs', 'lungs', 'lungs', 'lungs', 'lungs'] }
  ];
  const TASKS_PER_LEVEL = 5;
  const POINTS = 10;
  const BREATHS_NEEDED = 5;

  // Perjalanan udara: satu langkah untuk setiap tantangan di level napas.
  const BREATH_STEPS = [
    { title: 'Hidung', text: 'Udara masuk lewat hidung. Bulu hidung dan lendir menyaring debu.' },
    { title: 'Tenggorokan', text: 'Udara turun melalui batang tenggorokan (trakea).' },
    { title: 'Bronkus', text: 'Batang tenggorokan bercabang ke paru-paru kanan dan kiri.' },
    { title: 'Alveolus', text: 'Di gelembung kecil bernama alveolus, oksigen masuk ke dalam darah.' },
    { title: 'Hembuskan', text: 'Karbon dioksida keluar dari tubuh saat kita menghembuskan napas.' }
  ];

  /* ---------------------------------------------------------
     PROGRES (tersimpan di localStorage)
     --------------------------------------------------------- */
  const STORE_KEY = 'jelajah-organ-tubuh:v2';
  const progress = loadProgress();

  function loadProgress() {
    const fresh = { unlocked: 1, best: LEVELS.map(() => null), sound: true };
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY));
      if (!saved || !Array.isArray(saved.best)) return fresh;
      return {
        unlocked: Math.min(LEVELS.length, Math.max(1, Number(saved.unlocked) || 1)),
        best: LEVELS.map((_, i) => saved.best[i] || null),
        sound: saved.sound !== false
      };
    } catch {
      return fresh;
    }
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch { /* mode privat */ }
  }
  const isDone = (i) => Boolean(progress.best[i]);
  const totalScore = () => progress.best.reduce((sum, b) => sum + (b ? b.score : 0), 0);
  const starsFor = (mistakes) => (mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1);
  const starText = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);

  /* Status permainan yang sedang berjalan */
  const game = { level: 0, step: 0, score: 0, mistakes: 0, answered: false, placed: [] };

  /* ---------------------------------------------------------
     SUARA (Web Audio + suara baca)
     --------------------------------------------------------- */
  let audioCtx = null;
  function tone(freq, duration = 0.12, delay = 0, type = 'sine', volume = 0.08) {
    if (!progress.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(volume, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + duration);
    } catch { /* audio tidak didukung */ }
  }
  const sfx = {
    correct: () => { tone(660, 0.12); tone(880, 0.18, 0.1); },
    wrong: () => tone(190, 0.2, 0, 'triangle', 0.1),
    tap: (n = 0) => tone(400 + n * 70, 0.12),
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, i * 0.12))
  };

  const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  function speak(text) {
    if (!canSpeak || !progress.sound) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'id-ID';
    const voice = synth.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith('id'));
    if (voice) u.voice = voice;
    u.rate = 0.95;
    synth.speak(u);
  }
  const speakButton = (text, label = 'Dengarkan') =>
    canSpeak ? `<button class="speak-btn" type="button" data-speak="${text}" aria-label="${label}">🔈</button>` : '';
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-speak]');
    if (btn) {
      if (!progress.sound) toast('Nyalakan suara dulu ya 🔊');
      speak(btn.dataset.speak);
    }
  });

  /* ---------------------------------------------------------
     UI UMUM
     --------------------------------------------------------- */
  const SCREENS = ['homeScreen', 'mapScreen', 'atlasScreen', 'gameScreen', 'resultScreen'];
  function show(id) {
    SCREENS.forEach((s) => $('#' + s).classList.toggle('active', s === id));
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    const heading = $(`#${id} h1, #${id} h2`);
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  function updateScore() {
    $('#totalScore').textContent = totalScore();
    $('#gameScore').textContent = game.score;
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  }

  function confetti() {
    if (reducedMotion) return;
    const layer = $('#confettiLayer');
    const colors = ['#f5a623', '#55b83f', '#72c7ed', '#ff9eb8', '#a98be8', '#ffd84d'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.6 + 's';
      p.style.animationDuration = 2.2 + Math.random() * 1.6 + 's';
      p.style.setProperty('--drift', (Math.random() * 160 - 80).toFixed(0) + 'px');
      p.style.setProperty('--spin', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      p.addEventListener('animationend', () => p.remove());
      frag.append(p);
    }
    layer.append(frag);
  }

  function setSound(on) {
    progress.sound = on;
    saveProgress();
    const btn = $('#soundToggle');
    btn.textContent = on ? '🔊' : '🔇';
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Matikan suara' : 'Nyalakan suara');
    if (!on && canSpeak) window.speechSynthesis.cancel();
  }

  /* ---------------------------------------------------------
     BERANDA, PETA, KARTU ORGAN
     --------------------------------------------------------- */
  function renderHero() {
    $('#heroBody').innerHTML =
      bodySvg({ organs: ['lungs', 'heart', 'liver', 'stomach', 'intestine'], hero: true }) +
      `<span class="float-bubble bubble-heart">${organSvg('heart')}</span>` +
      `<span class="float-bubble bubble-lung">${organSvg('lungs')}</span>` +
      `<span class="float-bubble bubble-brain">${organSvg('brain')}</span>`;
  }

  function renderMap() {
    const grid = $('#levelGrid');
    grid.innerHTML = '';
    LEVELS.forEach((lvl, i) => {
      const done = isDone(i);
      const locked = i + 1 > progress.unlocked;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'level-card' + (done ? ' done' : '') + (!done && !locked ? ' current' : '');
      b.disabled = locked;
      b.innerHTML = `
        <span class="level-icon" style="background:${lvl.color}" aria-hidden="true">${lvl.icon}</span>
        <strong>Level ${i + 1}</strong>
        <b>${lvl.title}</b>
        <small>${lvl.sub}</small>
        <span class="level-stars" aria-label="${done ? progress.best[i].stars + ' dari 3 bintang' : 'Belum ada bintang'}">${starText(done ? progress.best[i].stars : 0)}</span>
        <span class="level-status">${done ? '✓ SELESAI' : locked ? '🔒 TERKUNCI' : '▶ MAIN'}</span>`;
      b.addEventListener('click', () => startLevel(i));
      grid.append(b);
    });

    const earned = LEVELS.filter((_, i) => isDone(i)).length;
    $('#badgeCount').textContent = `${earned}/${LEVELS.length}`;
    $('#badgeRow').innerHTML = LEVELS.map((lvl, i) => `
      <div class="badge${isDone(i) ? ' earned' : ''}" title="${isDone(i) ? lvl.badge : 'Selesaikan level ' + (i + 1)}">
        <span class="badge-medal" aria-hidden="true">${isDone(i) ? lvl.icon : '🔒'}</span>
        <span>${isDone(i) ? lvl.badge : '???'}</span>
      </div>`).join('');
    updateScore();
  }

  function renderAtlas() {
    $('#atlasGrid').innerHTML = ORGAN_IDS.map((id) => {
      const o = ORGANS[id];
      return `<article class="atlas-card">
        <div class="atlas-art">${organSvg(id)}</div>
        <div class="atlas-body">
          <div class="atlas-title"><h3>${o.name}</h3>${speakButton(`${o.name}. ${o.fn}`, 'Dengarkan ' + o.name)}</div>
          <span class="atlas-tag">${o.system}</span>
          <p><b>Tugas:</b> ${o.fn}</p>
          <p><b>Letak:</b> ${o.loc}</p>
          <p class="atlas-fact">💡 ${o.fact}</p>
        </div>
      </article>`;
    }).join('');
  }

  /* ---------------------------------------------------------
     ALUR PERMAINAN
     --------------------------------------------------------- */
  function startLevel(i) {
    Object.assign(game, { level: i, step: 0, score: 0, mistakes: 0, placed: [] });
    $('#confettiLayer').innerHTML = '';
    updateScore();
    $('#levelChip').textContent = `LEVEL ${i + 1}/${LEVELS.length}`;
    $('#gameTitle').textContent = LEVELS[i].title;
    $('#gameInstruction').textContent = LEVELS[i].instruction;
    show('gameScreen');
    renderTask();
  }

  const currentOrgan = () => LEVELS[game.level].tasks[game.step];

  function setProgress(steps) {
    $('#progressFill').style.width = `${(steps / TASKS_PER_LEVEL) * 100}%`;
    $('#progressTrack').setAttribute('aria-valuenow', String(steps));
  }

  function renderTask() {
    game.answered = false;
    const fb = $('#feedback');
    fb.innerHTML = '';
    fb.className = 'feedback';
    $('#nextTask').classList.add('hidden');
    $('#taskCount').textContent = `Tantangan ${game.step + 1}/${TASKS_PER_LEVEL}`;
    setProgress(game.step);

    const stage = $('#gameStage');
    stage.innerHTML = '';
    stage.className = 'game-stage stage-' + LEVELS[game.level].kind;
    const id = currentOrgan();
    const renderers = { tap: renderTap, find: renderFind, drag: renderDrag, match: renderMatch, breath: renderBreath };
    renderers[LEVELS[game.level].kind](stage, id);
  }

  function finishStep(message, fact) {
    if (game.answered) return;
    game.answered = true;
    game.score += POINTS;
    updateScore();
    sfx.correct();
    setProgress(game.step + 1);
    const fb = $('#feedback');
    fb.className = 'feedback good';
    fb.innerHTML = `<span>${message}</span>${fact ? `<span class="fact">💡 ${fact}</span>` : ''}`;
    const next = $('#nextTask');
    next.textContent = game.step + 1 >= TASKS_PER_LEVEL ? 'Selesaikan misi 🏁' : 'Lanjut ➜';
    next.classList.remove('hidden');
    next.focus({ preventScroll: true });
  }

  function wrong(message = 'Belum tepat, coba lagi ya! 💛') {
    if (game.answered) return;
    game.mistakes++;
    sfx.wrong();
    const fb = $('#feedback');
    fb.className = 'feedback bad';
    fb.innerHTML = `<span>${message}</span>`;
    // memicu ulang animasi goyang
    void fb.offsetWidth;
    fb.classList.add('nudge');
  }

  function flash(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 450);
  }

  /* Level 1 — Kebun Organ: ketuk organ sesuai nama */
  function renderTap(stage, id) {
    const o = ORGANS[id];
    stage.innerHTML = `
      <div class="scene-instruction compact">
        <strong>Temukan: ${o.name} ${speakButton(o.name, 'Dengarkan nama organ')}</strong>
        <p>Ketuk gambar organ yang namanya disebutkan!</p>
      </div>
      <div class="organ-grid">
        ${shuffle(ORGAN_IDS).map((x) => `
          <button class="organ-tile" type="button" data-organ="${x}">${organSvg(x)}<span>${ORGANS[x].name}</span></button>`).join('')}
      </div>`;
    $$('.organ-tile', stage).forEach((el) => el.addEventListener('click', () => {
      if (game.answered) return;
      if (el.dataset.organ === id) {
        el.classList.add('correct');
        finishStep(`Yeee! Kamu menemukan ${o.name}! +${POINTS} poin ⭐`, o.fact);
      } else {
        flash(el, 'wrong');
        wrong(`Ups, itu ${ORGANS[el.dataset.organ].name}. Cari ${o.name} ya!`);
      }
    }));
  }

  /* Level 2 — Misi Penemuan: cocokkan bentuk organ contoh */
  function renderFind(stage, id) {
    const o = ORGANS[id];
    const choices = shuffle([id, ...shuffle(ORGAN_IDS.filter((x) => x !== id)).slice(0, 5)]);
    stage.innerHTML = `
      <div class="scene-panel">
        <div class="scene-instruction">
          <div class="big-organ">${organSvg(id)}</div>
          <strong>Cari ${o.name}!</strong>
          <p>Perhatikan bentuknya, lalu ketuk organ yang sama di papan penjelajahan.</p>
          <p class="hint hidden" id="findHint">🧭 Petunjuk: letaknya di <b>${o.loc.toLowerCase()}</b>.</p>
        </div>
        <div class="explore-board">
          <span class="board-label">PAPAN PENJELAJAHAN</span>
          <div class="organ-targets">
            ${choices.map((x, i) => `
              <button class="target" type="button" data-organ="${x}" aria-label="Organ misteri ${i + 1}">
                ${organSvg(x)}<span class="target-name">?</span>
              </button>`).join('')}
          </div>
        </div>
      </div>`;
    $$('.target', stage).forEach((el) => el.addEventListener('click', () => {
      if (game.answered || el.classList.contains('revealed')) return;
      const picked = el.dataset.organ;
      $('.target-name', el).textContent = ORGANS[picked].name;
      el.classList.add('revealed');
      if (picked === id) {
        el.classList.add('found');
        finishStep(`Berhasil ditemukan! Penjelajah hebat! +${POINTS} poin ⭐`, o.fact);
      } else {
        el.classList.add('miss');
        flash(el, 'wrong');
        $('#findHint').classList.remove('hidden');
        wrong(`Itu ${ORGANS[picked].name}, bukan ${o.name}. Perhatikan bentuk organ contoh, ya!`);
      }
    }));
  }

  /* Level 3 — Pasang Organ: seret organ ke tubuh (sentuh, mouse, atau ketuk) */
  function renderDrag(stage, id) {
    const o = ORGANS[id];
    const opts = shuffle([id, ...shuffle(ORGAN_IDS.filter((x) => x !== id && !game.placed.includes(x))).slice(0, 3)]);
    stage.innerHTML = `
      <div class="drag-layout">
        <div class="scene-instruction">
          <strong>Tempatkan ${o.name}</strong>
          <p>Seret gambar organ ke gambar tubuh. Bisa juga ketuk organnya.</p>
          <div class="drag-bank">
            ${opts.map((x) => `
              <button class="drag-organ" type="button" data-organ="${x}" aria-label="Pasang ${ORGANS[x].name}">
                ${organSvg(x)}<span>${ORGANS[x].name}</span>
              </button>`).join('')}
          </div>
        </div>
        <div class="body-drop" id="dropZone">
          <div class="body-wrap" id="bodyWrap">${dragBody(id)}</div>
          <div class="drop-hint">${id === 'skin' ? 'KULIT MEMBUNGKUS SELURUH TUBUH' : 'LETAKKAN ORGAN DI SINI'}</div>
        </div>
      </div>`;

    const zone = $('#dropZone');
    const attempt = (picked) => {
      if (game.answered) return;
      if (picked === id) {
        game.placed.push(id);
        $('#bodyWrap').innerHTML = dragBody(null);
        zone.classList.add('placed');
        $('.drop-hint', zone).textContent = `${o.name.toUpperCase()} TERPASANG! ✓`;
        $$('.drag-organ', stage).forEach((b) => (b.disabled = true));
        finishStep(`Pas sekali! ${o.name} berhasil dipasang. +${POINTS} poin ⭐`, `Letak ${o.name.toLowerCase()}: ${o.loc.toLowerCase()}.`);
      } else {
        flash(zone, 'reject');
        wrong(`Itu ${ORGANS[picked].name}. Coba organ yang diminta, ya!`);
      }
    };
    $$('.drag-organ', stage).forEach((el) => makeDraggable(el, zone, attempt));
  }

  function dragBody(target) {
    const hasSkin = game.placed.includes('skin');
    return bodySvg({ organs: game.placed, ghost: true, skin: hasSkin, target });
  }

  function makeDraggable(el, zone, onDrop) {
    let suppressClick = false;
    el.addEventListener('click', () => {
      if (suppressClick) { suppressClick = false; return; }
      onDrop(el.dataset.organ);
    });
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || el.disabled || game.answered) return;
      const startX = e.clientX;
      const startY = e.clientY;
      const rect = el.getBoundingClientRect();
      let ghost = null;
      const isOver = (ev) => {
        const r = zone.getBoundingClientRect();
        return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
      };
      const place = (ev) => {
        ghost.style.transform = `translate(${ev.clientX - rect.width / 2}px, ${ev.clientY - rect.height / 2}px) rotate(-4deg)`;
      };
      const move = (ev) => {
        if (!ghost && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 6) {
          ghost = el.cloneNode(true);
          ghost.className = 'drag-organ drag-ghost';
          ghost.style.width = rect.width + 'px';
          ghost.style.height = rect.height + 'px';
          document.body.append(ghost);
          el.classList.add('dragging');
        }
        if (ghost) {
          ev.preventDefault();
          place(ev);
          zone.classList.toggle('over', isOver(ev));
        }
      };
      const end = (ev, cancelled) => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', onUp);
        el.removeEventListener('pointercancel', onCancel);
        zone.classList.remove('over');
        el.classList.remove('dragging');
        if (!ghost) return;
        ghost.remove();
        suppressClick = true;
        setTimeout(() => (suppressClick = false), 0);
        if (!cancelled && isOver(ev)) onDrop(el.dataset.organ);
      };
      const onUp = (ev) => end(ev, false);
      const onCancel = (ev) => end(ev, true);
      try { el.setPointerCapture(e.pointerId); } catch { /* abaikan */ }
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', onUp);
      el.addEventListener('pointercancel', onCancel);
    });
  }

  /* Level 4 — Dokter Cilik: cocokkan organ dengan fungsinya */
  function renderMatch(stage, id) {
    const o = ORGANS[id];
    const opts = shuffle([id, ...shuffle(ORGAN_IDS.filter((x) => x !== id)).slice(0, 3)]);
    stage.innerHTML = `
      <div class="match-layout">
        <div class="scene-instruction">
          <div class="big-organ">${organSvg(id)}</div>
          <strong>Apa tugas ${o.name}? ${speakButton('Apa tugas ' + o.name + '?', 'Dengarkan pertanyaan')}</strong>
          <p>Pilih jawaban yang paling tepat.</p>
        </div>
        <div class="function-options">
          ${opts.map((x, i) => `
            <button class="function-option" type="button" data-organ="${x}">
              <span class="option-letter">${'ABCD'[i]}</span><span>${ORGANS[x].fn}</span>
            </button>`).join('')}
        </div>
      </div>`;
    $$('.function-option', stage).forEach((el) => el.addEventListener('click', () => {
      if (game.answered || el.disabled) return;
      if (el.dataset.organ === id) {
        el.classList.add('correct');
        $$('.function-option', stage).forEach((b) => (b.disabled = true));
        finishStep(`Tepat sekali! ${o.name}: ${o.fn} +${POINTS} poin ⭐`, o.fact);
      } else {
        el.classList.add('wrong');
        el.disabled = true;
        wrong(`Belum tepat. Itu tugas ${ORGANS[el.dataset.organ].name.toLowerCase()}. Coba lagi!`);
      }
    }));
  }

  /* Level 5 — Latihan Napas: ketuk berulang sampai paru-paru penuh */
  function renderBreath(stage) {
    const info = BREATH_STEPS[game.step];
    let count = 0;
    stage.innerHTML = `
      <div class="breath-layout">
        <div class="breath-visual" id="breathVisual">
          <div class="breath-lungs" id="lungsAnim">${organSvg('lungs')}</div>
          <div class="air-layer" id="airLayer" aria-hidden="true"></div>
        </div>
        <div class="scene-instruction">
          <span class="breath-step">Perjalanan udara ${game.step + 1}/${BREATH_STEPS.length}: <b>${info.title}</b></span>
          <strong>Tarik dan hembuskan napas!</strong>
          <p>${info.text}</p>
          <p>Tekan tombol di bawah sebanyak <b>${BREATHS_NEEDED} kali</b> untuk membantu paru-paru bekerja.</p>
          <div class="breath-meter" role="progressbar" aria-label="Udara di paru-paru" aria-valuemin="0" aria-valuemax="${BREATHS_NEEDED}" aria-valuenow="0" id="breathMeter">
            <div class="breath-fill" id="breathFill"></div>
          </div>
          <div class="tap-counter" id="breathCount">0 / ${BREATHS_NEEDED} napas</div>
          <button class="tap-button" id="breathButton" type="button" aria-label="Tarik napas">🌬️</button>
        </div>
      </div>`;
    const lungs = $('#lungsAnim');
    $('#breathButton').addEventListener('click', () => {
      if (game.answered) return;
      count++;
      $('#breathCount').textContent = `${count} / ${BREATHS_NEEDED} napas`;
      $('#breathFill').style.width = `${(count / BREATHS_NEEDED) * 100}%`;
      $('#breathMeter').setAttribute('aria-valuenow', String(count));
      lungs.style.setProperty('--fill', String(1 + count * 0.04));
      flash(lungs, 'inhale');
      airPuff(count);
      sfx.tap(count);
      if (count >= BREATHS_NEEDED) {
        $('#breathButton').disabled = true;
        finishStep(`Napas hebat! Paru-paru membantu tubuh mendapatkan oksigen. +${POINTS} poin ⭐`, info.text);
      }
    });
  }

  function airPuff(n) {
    const layer = $('#airLayer');
    if (!layer || reducedMotion) return;
    ['O₂', 'O₂', 'CO₂'].forEach((label, i) => {
      const b = document.createElement('span');
      b.className = 'air-bubble' + (label === 'CO₂' ? ' out' : '');
      b.textContent = label;
      b.style.left = 30 + ((n * 17 + i * 23) % 40) + '%';
      b.style.animationDelay = i * 0.12 + 's';
      layer.append(b);
      setTimeout(() => b.remove(), 1400);
    });
  }

  function completeLevel() {
    const i = game.level;
    const stars = starsFor(game.mistakes);
    const firstClear = !isDone(i);
    const prev = progress.best[i];
    progress.best[i] = {
      score: Math.max(game.score, prev ? prev.score : 0),
      stars: Math.max(stars, prev ? prev.stars : 0)
    };
    progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, i + 2));
    saveProgress();
    updateScore();
    setProgress(TASKS_PER_LEVEL);

    const allDone = LEVELS.every((_, k) => isDone(k));
    const lvl = LEVELS[i];
    $('#resultMedal').textContent = lvl.icon;
    $('#resultTitle').textContent = lvl.badge;
    $('#resultStars').textContent = starText(stars);
    $('#resultStars').setAttribute('aria-label', `${stars} dari 3 bintang`);
    let text = `Kamu menyelesaikan ${TASKS_PER_LEVEL} tantangan`;
    text += firstClear ? ' dan mendapatkan lencana baru. ' : '. ';
    text += game.mistakes === 0 ? 'Sempurna, tanpa salah sekali pun! ' : `Ada ${game.mistakes} jawaban yang belum tepat, tidak apa-apa! `;
    if (allDone && firstClear && i === LEVELS.length - 1) text = 'Luar biasa! Semua lencana sudah terkumpul. Kamu resmi jadi Penjelajah Tubuh Sejati! 🏆';
    else if (allDone && firstClear) text += 'Semua lencana sudah terkumpul! 🏆';
    else text += 'Terus semangat belajar!';
    $('#resultText').textContent = text;
    $('#missionScore').textContent = `${game.score} poin`;

    const cont = $('#continueButton');
    const last = i === LEVELS.length - 1;
    cont.textContent = last ? 'Lihat semua misi ✓' : 'Misi berikutnya ➜';
    cont.onclick = () => (last ? (renderMap(), show('mapScreen')) : startLevel(i + 1));

    show('resultScreen');
    sfx.win();
    confetti();
  }

  /* ---------------------------------------------------------
     TOMBOL & NAVIGASI
     --------------------------------------------------------- */
  const goMap = () => { renderMap(); show('mapScreen'); };

  $('#nextTask').addEventListener('click', () => {
    game.step++;
    if (game.step >= TASKS_PER_LEVEL) completeLevel();
    else renderTask();
  });
  $('#startButton').addEventListener('click', goMap);
  $('#backHome').addEventListener('click', () => show('homeScreen'));
  $('#backMap').addEventListener('click', goMap);
  $('#resultMap').addEventListener('click', goMap);
  $('#retryButton').addEventListener('click', () => startLevel(game.level));
  let atlasReturn = 'homeScreen';
  const openAtlas = (from) => { atlasReturn = from; show('atlasScreen'); };
  $('#atlasButton').addEventListener('click', () => openAtlas('homeScreen'));
  $('#mapAtlas').addEventListener('click', () => openAtlas('mapScreen'));
  $('#atlasBack').addEventListener('click', () => (atlasReturn === 'mapScreen' ? goMap() : show('homeScreen')));
  $('#brandHome').addEventListener('click', (e) => { e.preventDefault(); show('homeScreen'); });
  $('#soundToggle').addEventListener('click', () => {
    setSound(!progress.sound);
    toast(progress.sound ? 'Suara aktif' : 'Suara dimatikan');
  });
  $('#resetProgress').addEventListener('click', () => {
    if (!confirm('Hapus semua progres, bintang, dan lencana? Permainan akan dimulai dari Level 1.')) return;
    progress.unlocked = 1;
    progress.best = LEVELS.map(() => null);
    saveProgress();
    renderMap();
    toast('Progres sudah diulang dari awal');
  });

  /* ---------------------------------------------------------
     MULAI
     --------------------------------------------------------- */
  renderHero();
  renderAtlas();
  renderMap();
  setSound(progress.sound);
  if (canSpeak) window.speechSynthesis.getVoices(); // memuat daftar suara lebih awal
})();
