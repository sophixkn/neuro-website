// ═══════════════════════════════════════════════════════
//  NEURORECOVER Y — Main App Module
// ═══════════════════════════════════════════════════════

const App = (() => {

  // ─── STATE ───────────────────────────────────────────
  let state = {
    userName: '',
    streak: 0,
    lastActiveDate: null,
    totalSessions: 0,
    brainSessions: 0,
    moveSessions: 0,
    nutrSessions: 0,
    hydrationGoals: 0,
    gamesPlayed: 0,
    weekActivity: {},   // { "YYYY-MM-DD": sessionsCount }
    scores: {},         // { gameName: { value, unit } }
    todayCompleted: {}, // { "YYYY-MM-DD": { brain: bool, move: bool, nutr: bool } }
  };

  // ─── STORAGE ─────────────────────────────────────────
  function save() {
    localStorage.setItem('nrState', JSON.stringify(state));
  }

  function load() {
    const raw = localStorage.getItem('nrState');
    if (raw) {
      try { state = { ...state, ...JSON.parse(raw) }; } catch(e) {}
    }
  }

  // ─── DATE HELPERS ────────────────────────────────────
  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function updateStreak() {
    const t = today();
    if (state.lastActiveDate === t) return;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = yesterday.toISOString().slice(0, 10);
    if (state.lastActiveDate === yStr) {
      state.streak++;
    } else if (state.lastActiveDate !== t) {
      state.streak = 1;
    }
    state.lastActiveDate = t;
    save();
    updateStreakDisplay();
  }

  function updateStreakDisplay() {
    document.getElementById('streak-count').textContent = state.streak;
    document.getElementById('stat-streak').textContent = state.streak;
    if (document.getElementById('prog-streak')) {
      document.getElementById('prog-streak').textContent = state.streak;
    }
  }

  // ─── ONBOARDING ──────────────────────────────────────
  function completeOnboarding() {
    const nameInput = document.getElementById('user-name-input');
    const name = nameInput.value.trim() || 'Champion';
    state.userName = name;
    save();
    document.getElementById('onboarding').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    boot();
  }

  // ─── BOOT ────────────────────────────────────────────
  function boot() {
    load();

    const name = state.userName || 'there';
    document.getElementById('user-display-name').textContent = name;

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
    document.getElementById('time-greeting').textContent = greeting;

    const dateStr = new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    document.getElementById('today-date').textContent = dateStr;

    updateStreak();
    updateStreakDisplay();
    renderDashboard();
    renderMovement('gentle');
    renderNutritionToday();
    renderBrainFoods();
    renderWeeklyMenu();
    renderHydration();
    renderProgress();
    Games.init();
  }

  // ─── TAB NAVIGATION ──────────────────────────────────
  function showTab(name) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('tab-' + name).classList.add('active');
    document.querySelector(`.nav-btn[data-tab="${name}"]`).classList.add('active');
    if (name === 'progress') renderProgress();
  }

  // ─── DASHBOARD ───────────────────────────────────────
  function renderDashboard() {
    renderSessions();
    renderDailyTip();
    updateDailyProgress();

    document.getElementById('stat-sessions').textContent = state.totalSessions;
    document.getElementById('stat-brain').textContent = state.scores.memory?.value || '—';
  }

  function renderSessions() {
    const t = today();
    const done = state.todayCompleted[t] || {};
    const dayOfWeek = new Date().getDay();

    // Pick today's exercises based on day of week
    const brainGames = [
      { name: 'Memory Match',      type: 'brain',    icon: '🃏', desc: 'Card matching game', tab: 'brain', game: 'memory' },
      { name: 'Attention Spotlight', type: 'brain',  icon: '🎯', desc: 'Focus training',     tab: 'brain', game: 'attention' },
      { name: 'Math Boost',         type: 'brain',   icon: '🔢', desc: 'Mental arithmetic',  tab: 'brain', game: 'math' },
      { name: 'Word Association',   type: 'brain',   icon: '💬', desc: 'Semantic memory',    tab: 'brain', game: 'words' },
      { name: 'Reaction Time',      type: 'brain',   icon: '⚡', desc: 'Processing speed',   tab: 'brain', game: 'reaction' },
      { name: 'Memory Match',       type: 'brain',   icon: '🃏', desc: 'Card matching game', tab: 'brain', game: 'memory' },
      { name: 'Attention Spotlight',type: 'brain',   icon: '🎯', desc: 'Focus training',     tab: 'brain', game: 'attention' },
    ];
    const moveExs = [
      { name: 'Gentle Warm-up',    type: 'movement', icon: '🌱', desc: '5 gentle exercises', tab: 'movement', cat: 'gentle' },
      { name: 'Aerobic Cardio',    type: 'movement', icon: '❤️', desc: 'Heart-pumping moves', tab: 'movement', cat: 'aerobic' },
      { name: 'Balance Training',  type: 'movement', icon: '⚖️', desc: 'Stability exercises', tab: 'movement', cat: 'balance' },
      { name: 'Fine Motor Skills', type: 'movement', icon: '✋', desc: 'Hand & finger work',  tab: 'movement', cat: 'fine-motor' },
      { name: 'Stretching',        type: 'movement', icon: '🧘', desc: 'Flexibility & breath',tab: 'movement', cat: 'stretching' },
      { name: 'Gentle Warm-up',    type: 'movement', icon: '🌱', desc: '5 gentle exercises', tab: 'movement', cat: 'gentle' },
      { name: 'Aerobic Cardio',    type: 'movement', icon: '❤️', desc: 'Heart-pumping moves', tab: 'movement', cat: 'aerobic' },
    ];
    const nutrItems = [
      { name: 'Mediterranean Day', type: 'nutrition', icon: '🥗', desc: 'Olive oil, fish & veg', tab: 'nutrition', section: 'today' },
      { name: 'Omega-3 Focus',     type: 'nutrition', icon: '🐟', desc: 'Brain-building fats',   tab: 'nutrition', section: 'foods' },
      { name: 'Anti-Inflammatory', type: 'nutrition', icon: '🫐', desc: 'Berries & greens',      tab: 'nutrition', section: 'today' },
      { name: 'Mediterranean Day', type: 'nutrition', icon: '🥗', desc: 'Olive oil, fish & veg', tab: 'nutrition', section: 'today' },
      { name: 'Hydration Day',     type: 'nutrition', icon: '💧', desc: 'Track 8 glasses',       tab: 'nutrition', section: 'hydration' },
      { name: 'Brain Foods',       type: 'nutrition', icon: '🧠', desc: 'Eat for neurons',       tab: 'nutrition', section: 'foods' },
      { name: 'Mediterranean Day', type: 'nutrition', icon: '🥗', desc: 'Olive oil, fish & veg', tab: 'nutrition', section: 'today' },
    ];

    const sessions = [
      { ...brainGames[dayOfWeek], key: 'brain',  label: '🧠 Brain Training' },
      { ...moveExs[dayOfWeek],   key: 'move',   label: '🏃 Movement' },
      { ...nutrItems[dayOfWeek], key: 'nutr',   label: '🥗 Nutrition' },
    ];

    const grid = document.getElementById('sessions-grid');
    grid.innerHTML = '';

    sessions.forEach(s => {
      const isDone = done[s.key] || false;
      const card = document.createElement('div');
      card.className = 'session-card' + (isDone ? ' done' : '');
      card.innerHTML = `
        <div class="session-icon">${s.icon}</div>
        <div class="session-type">${s.label}</div>
        <div class="session-title">${s.name}</div>
        <div class="session-meta">${s.desc}</div>
        <div class="session-check">${isDone ? '✅' : '○'}</div>
      `;
      card.addEventListener('click', () => {
        showTab(s.tab);
        if (s.game) Games.showGame(s.game);
        if (s.cat)  Movement.showCategory(s.cat);
        if (s.section) Nutrition.showSection(s.section);
      });
      grid.appendChild(card);
    });
  }

  function renderDailyTip() {
    const tips = DATA.tips;
    const idx = new Date().getDate() % tips.length;
    const tip = tips[idx];
    document.getElementById('daily-tip').innerHTML = `
      <div class="daily-tip-label">💡 Today's Recovery Tip</div>
      <div class="daily-tip-text">${tip}</div>
    `;
  }

  function updateDailyProgress() {
    const t = today();
    const done = state.todayCompleted[t] || {};
    const count = Object.values(done).filter(Boolean).length;
    const pct = Math.round((count / 3) * 100);
    document.getElementById('daily-progress-fill').style.width = pct + '%';
    document.getElementById('daily-pct').textContent = pct + '%';
    document.getElementById('tasks-done').textContent = count;
  }

  // ─── MARK SESSION COMPLETE ───────────────────────────
  function markSessionComplete(type) {
    const t = today();
    if (!state.todayCompleted[t]) state.todayCompleted[t] = {};
    if (state.todayCompleted[t][type]) return; // already done

    state.todayCompleted[t][type] = true;
    state.totalSessions++;
    if (type === 'brain') state.brainSessions++;
    if (type === 'move')  state.moveSessions++;
    if (type === 'nutr')  state.nutrSessions++;

    if (!state.weekActivity[t]) state.weekActivity[t] = 0;
    state.weekActivity[t]++;

    updateStreak();
    save();
    updateDailyProgress();
    renderSessions();
    document.getElementById('stat-sessions').textContent = state.totalSessions;
    checkAchievements();
    showToast('✅ Session complete! Great work.');
  }

  // ─── SCORES ──────────────────────────────────────────
  function recordScore(game, value, unit) {
    if (!state.scores[game] || value < (state.scores[game].value || Infinity)) {
      if (unit !== 'ms avg' || !state.scores[game]) {
        state.scores[game] = { value, unit };
      }
    }
    if (unit === 'ms avg') {
      if (!state.scores[game] || value < state.scores[game].value) {
        state.scores[game] = { value, unit };
      }
    }
    state.gamesPlayed = Object.keys(state.scores).length;

    // Count brain session
    markSessionComplete('brain');
    save();
  }

  // ─── TOAST ───────────────────────────────────────────
  function showToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = `
      position:fixed;bottom:80px;left:50%;transform:translateX(-50%);
      background:#1e293b;color:white;padding:12px 20px;border-radius:99px;
      font-size:14px;font-weight:600;z-index:999;white-space:nowrap;
      animation:slideUp .3s ease;
    `;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2500);
  }

  // ─── ACHIEVEMENTS ────────────────────────────────────
  function checkAchievements() {
    DATA.achievements.forEach(ach => {
      if (ach.condition(state)) {
        const key = 'ach_' + ach.id;
        if (!localStorage.getItem(key)) {
          localStorage.setItem(key, '1');
          setTimeout(() => showToast(`🏆 Achievement unlocked: ${ach.name}!`), 500);
        }
      }
    });
  }

  // ─── PROGRESS TAB ────────────────────────────────────
  function renderProgress() {
    document.getElementById('prog-streak').textContent = state.streak;
    document.getElementById('prog-total').textContent = state.totalSessions;
    document.getElementById('prog-score').textContent = state.scores.memory?.value || '—';

    renderWeekChart();
    renderScoresTable();
    renderAchievements();
  }

  function renderWeekChart() {
    const chart = document.getElementById('week-chart');
    chart.innerHTML = '';
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const t = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(t);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0,10);
      const count = state.weekActivity[key] || 0;
      const isToday = i === 0;
      const heightPct = count > 0 ? Math.min(100, count * 33) : 8;

      const col = document.createElement('div');
      col.className = 'week-day-col';
      col.innerHTML = `
        <div class="week-bar-wrap">
          <div class="week-bar ${count > 0 ? 'has-data' : ''} ${isToday ? 'today' : ''}"
               style="height:${heightPct}%"></div>
        </div>
        <div class="week-day-label">${days[d.getDay()]}</div>
      `;
      chart.appendChild(col);
    }
  }

  function renderScoresTable() {
    const table = document.getElementById('scores-table');
    const games = [
      { key: 'memory',   icon: '🃏', name: 'Memory Match' },
      { key: 'attention',icon: '🎯', name: 'Attention Spotlight' },
      { key: 'math',     icon: '🔢', name: 'Math Boost' },
      { key: 'words',    icon: '💬', name: 'Word Association' },
      { key: 'reaction', icon: '⚡', name: 'Reaction Time' },
    ];
    table.innerHTML = '';
    games.forEach(g => {
      const s = state.scores[g.key];
      const row = document.createElement('div');
      row.className = 'score-row';
      row.innerHTML = `
        <span class="score-game-icon">${g.icon}</span>
        <span class="score-game-name">${g.name}</span>
        ${s
          ? `<span class="score-value">${s.value}</span><span class="score-label">${s.unit}</span>`
          : `<span class="score-label" style="color:var(--text-light)">Not played yet</span>`}
      `;
      table.appendChild(row);
    });
  }

  function renderAchievements() {
    const grid = document.getElementById('achievements');
    grid.innerHTML = '';
    DATA.achievements.forEach(ach => {
      const unlocked = ach.condition(state);
      const div = document.createElement('div');
      div.className = 'achievement ' + (unlocked ? 'unlocked' : 'locked');
      div.innerHTML = `
        <span class="ach-icon">${ach.icon}</span>
        <div class="ach-name">${ach.name}</div>
        <div class="ach-desc">${ach.desc}</div>
      `;
      grid.appendChild(div);
    });
  }

  // ─── RESET ───────────────────────────────────────────
  function confirmReset() {
    if (confirm('Reset all progress? This cannot be undone.')) resetProgress();
  }

  function resetProgress() {
    state = {
      userName: state.userName,
      streak: 0, lastActiveDate: null,
      totalSessions: 0, brainSessions: 0, moveSessions: 0,
      nutrSessions: 0, hydrationGoals: 0, gamesPlayed: 0,
      weekActivity: {}, scores: {}, todayCompleted: {},
    };
    DATA.achievements.forEach(a => localStorage.removeItem('ach_' + a.id));
    save();
    renderDashboard();
    renderProgress();
    showToast('Progress reset.');
  }

  // ─── INIT ────────────────────────────────────────────
  function init() {
    load();
    if (state.userName) {
      document.getElementById('onboarding').classList.add('hidden');
      document.getElementById('app').classList.remove('hidden');
      boot();
    }
    // Enter on name input
    document.getElementById('user-name-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') completeOnboarding();
    });
  }

  return {
    init, boot, showTab, completeOnboarding, markSessionComplete, recordScore,
    renderProgress, confirmReset, resetProgress, showToast
  };

})();

// ═══════════════════════════════════════════════════════
//  MOVEMENT MODULE
// ═══════════════════════════════════════════════════════
const Movement = (() => {

  let timerInterval = null, timerSeconds = 0, timerRunning = false;
  let currentExercise = null;

  function showCategory(cat) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`.cat-btn[data-cat="${cat}"]`).classList.add('active');
    renderExercises(cat);
  }

  function renderExercises(cat) {
    const list = document.getElementById('exercise-list');
    list.innerHTML = '';
    const exs = DATA.exercises[cat] || [];
    exs.forEach(ex => {
      const t = App ? '' : '';
      const isDone = false; // Could track per session
      const card = document.createElement('div');
      card.className = 'exercise-card';
      card.innerHTML = `
        <div class="ex-icon">${ex.icon}</div>
        <div class="ex-info">
          <div class="ex-name">${ex.name}</div>
          <div class="ex-desc">${ex.desc.substring(0, 80)}...</div>
          <div class="ex-tags">${ex.tags.map(t=>`<span class="ex-tag">${t}</span>`).join('')}</div>
        </div>
        <div class="ex-arrow">›</div>
      `;
      card.addEventListener('click', () => openExercise(ex));
      list.appendChild(card);
    });
  }

  function openExercise(ex) {
    currentExercise = ex;
    resetTimer();
    document.getElementById('modal-ex-icon').textContent = ex.icon;
    document.getElementById('modal-ex-name').textContent = ex.name;
    document.getElementById('modal-ex-desc').textContent = ex.desc;
    document.getElementById('modal-ex-sets').textContent = ex.sets;
    document.getElementById('modal-ex-duration').textContent = formatTime(ex.duration) + ' recommended';
    document.getElementById('timer-display').textContent = formatTime(ex.duration);
    timerSeconds = ex.duration;
    document.getElementById('exercise-modal').classList.remove('hidden');
  }

  function closeModal() {
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('exercise-modal').classList.add('hidden');
    document.getElementById('timer-btn').textContent = '▶ Start';
  }

  function closeModalOutside(e) {
    if (e.target.id === 'exercise-modal') closeModal();
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      document.getElementById('timer-btn').textContent = '▶ Resume';
    } else {
      timerRunning = true;
      document.getElementById('timer-btn').textContent = '⏸ Pause';
      timerInterval = setInterval(() => {
        if (timerSeconds <= 0) {
          clearInterval(timerInterval);
          timerRunning = false;
          document.getElementById('timer-btn').textContent = '✓ Done!';
          App.showToast('⏱️ Timer complete!');
          return;
        }
        timerSeconds--;
        document.getElementById('timer-display').textContent = formatTime(timerSeconds);
      }, 1000);
    }
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSeconds = currentExercise ? currentExercise.duration : 0;
    document.getElementById('timer-display').textContent = formatTime(timerSeconds);
    document.getElementById('timer-btn').textContent = '▶ Start';
  }

  function markComplete() {
    clearInterval(timerInterval);
    closeModal();
    App.markSessionComplete('move');
    App.showToast('💪 Exercise complete! Well done!');
  }

  function formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2,'0')}`;
  }

  return { showCategory, renderExercises, openExercise, closeModal, closeModalOutside, toggleTimer, resetTimer, markComplete };

})();

// ═══════════════════════════════════════════════════════
//  NUTRITION MODULE
// ═══════════════════════════════════════════════════════
const Nutrition = (() => {

  let waterCount = 0;

  function showSection(sec) {
    document.querySelectorAll('.nutr-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nutr-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('nutr-' + sec).classList.add('active');
    document.querySelector(`.nutr-btn[data-nutr="${sec}"]`).classList.add('active');
  }

  function renderToday() {
    const dayIdx = new Date().getDay();
    const menu = DATA.meals[dayIdx];
    const container = document.getElementById('todays-meals');
    container.innerHTML = '';

    const order = [
      { key: 'breakfast', label: '🌅 Breakfast' },
      { key: 'snack1',    label: '🍎 Morning Snack' },
      { key: 'lunch',     label: '☀️ Lunch' },
      { key: 'snack2',    label: '🍫 Afternoon Snack' },
      { key: 'dinner',    label: '🌙 Dinner' },
    ];

    order.forEach(item => {
      const meal = menu[item.key];
      if (!meal) return;
      const sec = document.createElement('div');
      sec.className = 'meal-section';
      sec.innerHTML = `<div class="meal-section-title">${item.label}</div>`;
      const card = document.createElement('div');
      card.className = 'meal-card';
      card.innerHTML = `
        <div class="meal-icon">${meal.icon}</div>
        <div class="meal-info">
          <div class="meal-name">${meal.name}</div>
          <div class="meal-desc">${meal.desc}</div>
          <div class="meal-nutrients">${meal.nutrients.map(n=>`<span class="nutrient-tag">${n}</span>`).join('')}</div>
        </div>
      `;
      sec.appendChild(card);

      // Mark Meal as done button
      const doneBtn = document.createElement('button');
      doneBtn.style.cssText = 'margin-top:8px;padding:8px 16px;border-radius:99px;background:var(--green-light);color:var(--green);border:2px solid var(--green);font-size:12px;font-weight:700;cursor:pointer;';
      doneBtn.textContent = '✓ I had this meal';
      doneBtn.addEventListener('click', () => {
        doneBtn.textContent = '✅ Logged!';
        doneBtn.disabled = true;
        App.markSessionComplete('nutr');
      });
      sec.appendChild(doneBtn);
      container.appendChild(sec);
    });

    // Mediterranean diet banner
    const banner = document.createElement('div');
    banner.style.cssText = 'background:linear-gradient(135deg,#78350f,#d97706);color:white;border-radius:14px;padding:20px;margin-top:16px;';
    banner.innerHTML = `
      <div style="font-size:24px;margin-bottom:8px">🫒 Mediterranean Approach</div>
      <p style="font-size:13px;opacity:0.9;line-height:1.6">Every meal is inspired by the Mediterranean diet — the gold standard for stroke prevention and brain recovery. Rich in omega-3s, antioxidants, olive oil, and plant diversity, this dietary pattern reduces second-stroke risk by up to 33%.</p>
    `;
    container.appendChild(banner);
  }

  function renderBrainFoods() {
    const container = document.getElementById('brain-foods-list');
    container.innerHTML = `
      <div class="brain-foods-intro">
        🔬 <strong>Evidence-based:</strong> These foods are supported by peer-reviewed research for neuroprotection, reducing neuroinflammation, and supporting neuroplasticity after stroke.
      </div>
    `;
    DATA.brainFoods.forEach(group => {
      const div = document.createElement('div');
      div.className = 'food-group';
      div.innerHTML = `<div class="food-group-title">${group.group}</div>`;
      const grid = document.createElement('div');
      grid.className = 'foods-grid';
      group.items.forEach(food => {
        const card = document.createElement('div');
        card.className = 'food-card';
        card.innerHTML = `
          <span class="food-emoji">${food.emoji}</span>
          <div class="food-name">${food.name}</div>
          <div class="food-why">${food.why}</div>
        `;
        grid.appendChild(card);
      });
      div.appendChild(grid);
      container.appendChild(div);
    });
  }

  function renderWeekly() {
    const container = document.getElementById('weekly-menu');
    container.innerHTML = '<p style="font-size:14px;color:var(--text-muted);margin-bottom:16px">A full week of brain-optimised Mediterranean meals. Click any day to see details.</p>';
    DATA.weeklyMenu.forEach(day => {
      const card = document.createElement('div');
      card.className = 'week-day-card';
      card.innerHTML = `
        <div class="day-header" onclick="this.nextElementSibling.classList.toggle('open');this.querySelector('.day-arrow').classList.toggle('open')">
          <span style="font-size:20px">${getDayEmoji(day.day)}</span>
          <span class="day-name">${day.day}</span>
          <span class="day-arrow">›</span>
        </div>
        <div class="day-meals ${day.day === getTodayName() ? 'open' : ''}">
          ${Object.entries(day.meals).map(([type, text]) => `
            <div class="day-meal-item">
              <span class="day-meal-type">${type}</span>
              <span class="day-meal-text">${text}</span>
            </div>
          `).join('')}
        </div>
      `;
      container.appendChild(card);
    });
  }

  function getDayEmoji(day) {
    const emojis = { Monday:'🌙', Tuesday:'🌟', Wednesday:'⛅', Thursday:'🌤️', Friday:'🎉', Saturday:'🌈', Sunday:'☀️' };
    return emojis[day] || '📅';
  }

  function getTodayName() {
    return new Date().toLocaleDateString('en-GB', { weekday: 'long' });
  }

  function renderHydrationUI() {
    const container = document.getElementById('water-glasses');
    container.innerHTML = '';
    const saved = parseInt(localStorage.getItem('nr_water_' + new Date().toDateString()) || '0');
    waterCount = saved;

    for (let i = 0; i < 8; i++) {
      const glass = document.createElement('div');
      glass.className = 'glass' + (i < waterCount ? ' filled' : '');
      glass.textContent = '🥛';
      glass.addEventListener('click', () => toggleGlass(i));
      container.appendChild(glass);
    }
    updateHydrationStatus();
  }

  function toggleGlass(idx) {
    waterCount = idx + 1;
    localStorage.setItem('nr_water_' + new Date().toDateString(), waterCount);
    renderHydrationUI();
    if (waterCount >= 8) {
      App.showToast('💧 Daily hydration goal complete! 🎉');
      // Track achievement
      const key = 'nr_hydration_goals';
      const current = parseInt(localStorage.getItem(key) || '0');
      localStorage.setItem(key, current + 1);
    }
  }

  function resetHydration() {
    waterCount = 0;
    localStorage.setItem('nr_water_' + new Date().toDateString(), 0);
    renderHydrationUI();
  }

  function updateHydrationStatus() {
    document.getElementById('hydration-status').textContent = `${waterCount} / 8 glasses today ${waterCount >= 8 ? '🎉' : ''}`;
  }

  return {
    showSection,
    renderToday,
    renderBrainFoods,
    renderWeekly,
    renderHydrationUI,
    resetHydration,
    toggleGlass
  };

})();

// ─── WIRE UP INIT CALLS ──────────────────────────────

function renderMovement(cat) { Movement.showCategory(cat); }

function renderNutritionToday()  { Nutrition.renderToday(); }
function renderBrainFoods()      { Nutrition.renderBrainFoods(); }
function renderWeeklyMenu()      { Nutrition.renderWeekly(); }
function renderHydration()       { Nutrition.renderHydrationUI(); }

// ─── BOOT ─────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => App.init());
