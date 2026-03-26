// ═══════════════════════════════════════════════════════
//  NEURORECOVER Y — Games Module
// ═══════════════════════════════════════════════════════

const Games = (() => {

  // ─── SHOW GAME ─────────────────────────────────────────
  function showGame(name) {
    document.querySelectorAll('.game-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.game-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('game-' + name).classList.add('active');
    document.querySelector(`.game-btn[data-game="${name}"]`).classList.add('active');
  }

  // ═══════════════════════════════════════════════════════
  //  MEMORY MATCH
  // ═══════════════════════════════════════════════════════
  const EMOJIS = ['🧠','🌟','🎯','🏆','💡','🌊','🌿','🦋','🍎','🎵','🔬','🫀','🦋','🌈','🎨','🏅'];
  let memCards = [], memFlipped = [], memMatched = 0, memMoves = 0;
  let memTimerInterval = null, memSeconds = 0;
  let memLocked = false;

  function resetMemory() {
    clearInterval(memTimerInterval);
    memFlipped = []; memMatched = 0; memMoves = 0; memSeconds = 0; memLocked = false;
    document.getElementById('mem-moves').textContent = '0';
    document.getElementById('mem-pairs').textContent = '0';
    document.getElementById('mem-timer').textContent = '0:00';
    document.getElementById('mem-result').classList.add('hidden');

    const pairs = EMOJIS.slice(0, 8);
    const deck = [...pairs, ...pairs].sort(() => Math.random() - 0.5);
    memCards = deck;

    const board = document.getElementById('memory-board');
    board.innerHTML = '';

    deck.forEach((emoji, i) => {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.dataset.index = i;
      card.dataset.value = emoji;
      card.innerHTML = `
        <div class="card-front"><span class="card-back-symbol">?</span></div>
        <div class="card-back">${emoji}</div>
      `;
      card.addEventListener('click', () => flipCard(card));
      board.appendChild(card);
    });
  }

  function flipCard(card) {
    if (memLocked) return;
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;
    if (memFlipped.length === 2) return;

    if (!memTimerInterval) {
      memTimerInterval = setInterval(() => {
        memSeconds++;
        const m = Math.floor(memSeconds / 60);
        const s = memSeconds % 60;
        document.getElementById('mem-timer').textContent = `${m}:${s.toString().padStart(2,'0')}`;
      }, 1000);
    }

    card.classList.add('flipped');
    memFlipped.push(card);

    if (memFlipped.length === 2) {
      memMoves++;
      document.getElementById('mem-moves').textContent = memMoves;
      memLocked = true;

      const [a, b] = memFlipped;
      if (a.dataset.value === b.dataset.value) {
        a.classList.add('matched');
        b.classList.add('matched');
        memMatched++;
        document.getElementById('mem-pairs').textContent = memMatched;
        memFlipped = [];
        memLocked = false;

        if (memMatched === 8) {
          clearInterval(memTimerInterval);
          App.recordScore('memory', memMoves, 'moves');
          const res = document.getElementById('mem-result');
          res.innerHTML = `<h4>🎉 Excellent!</h4><p>Completed in ${memMoves} moves and ${document.getElementById('mem-timer').textContent}. Great memory work!</p>`;
          res.classList.remove('hidden');
        }
      } else {
        setTimeout(() => {
          a.classList.remove('flipped');
          b.classList.remove('flipped');
          memFlipped = [];
          memLocked = false;
        }, 900);
      }
    }
  }

  // ═══════════════════════════════════════════════════════
  //  ATTENTION SPOTLIGHT
  // ═══════════════════════════════════════════════════════
  const ATT_SYMBOLS = ['🌀','🔶','🔷','🔸','🔹','🟥','🟦','🟨','🟩','🟪'];
  let attScore = 0, attHits = 0, attTimer = 30, attInterval = null, attActive = false;
  let attTargetIndex = -1;

  function startAttention() {
    attScore = 0; attHits = 0; attTimer = 30; attActive = true;
    document.getElementById('att-score').textContent = '0';
    document.getElementById('att-hits').textContent = '0';
    document.getElementById('att-timer').textContent = '30';
    document.getElementById('att-result').classList.add('hidden');
    document.getElementById('att-start-btn').disabled = true;
    document.getElementById('att-start-btn').textContent = 'Playing...';
    drawAttentionGrid();
    attInterval = setInterval(attTick, 1000);
    setNewTarget();
  }

  function drawAttentionGrid() {
    const board = document.getElementById('attention-board');
    board.innerHTML = '';
    for (let i = 0; i < 25; i++) {
      const cell = document.createElement('div');
      cell.className = 'att-cell';
      cell.dataset.index = i;
      const sym = ATT_SYMBOLS[Math.floor(Math.random() * (ATT_SYMBOLS.length - 1)) + 1];
      cell.textContent = sym;
      cell.addEventListener('click', () => attClick(i));
      board.appendChild(cell);
    }
  }

  function setNewTarget() {
    if (!attActive) return;
    const cells = document.querySelectorAll('.att-cell');
    cells.forEach(c => c.classList.remove('target'));
    attTargetIndex = Math.floor(Math.random() * 25);
    const target = cells[attTargetIndex];
    if (target) {
      target.textContent = '⭐';
      target.classList.add('target');
    }
  }

  function attClick(index) {
    if (!attActive) return;
    if (index === attTargetIndex) {
      attScore += 10; attHits++;
      document.getElementById('att-score').textContent = attScore;
      document.getElementById('att-hits').textContent = attHits;
      setNewTarget();
      setTimeout(drawAttentionGrid, 100);
      setTimeout(setNewTarget, 200);
    } else {
      attScore = Math.max(0, attScore - 3);
      document.getElementById('att-score').textContent = attScore;
    }
  }

  function attTick() {
    attTimer--;
    document.getElementById('att-timer').textContent = attTimer;
    if (attTimer <= 0) {
      clearInterval(attInterval);
      attActive = false;
      document.getElementById('att-start-btn').disabled = false;
      document.getElementById('att-start-btn').textContent = '▶ Play Again';
      document.getElementById('attention-board').innerHTML = '<div class="att-placeholder">Game over!</div>';
      App.recordScore('attention', attScore, 'pts');
      const res = document.getElementById('att-result');
      res.innerHTML = `<h4>⭐ ${attScore} points!</h4><p>You found the target ${attHits} times. Your attention and speed are improving!</p>`;
      res.classList.remove('hidden');
    }
  }

  // ═══════════════════════════════════════════════════════
  //  MATH BOOST
  // ═══════════════════════════════════════════════════════
  let mathScore = 0, mathStreak = 0, mathTimer = 60, mathInterval = null;
  let mathActive = false, mathAnswer = 0;

  function startMath() {
    mathScore = 0; mathStreak = 0; mathTimer = 60; mathActive = true;
    document.getElementById('math-score').textContent = '0';
    document.getElementById('math-streak').textContent = '0';
    document.getElementById('math-timer').textContent = '60';
    document.getElementById('math-result').classList.add('hidden');
    document.getElementById('math-start-btn').style.display = 'none';
    nextMathQuestion();
    mathInterval = setInterval(() => {
      mathTimer--;
      document.getElementById('math-timer').textContent = mathTimer;
      if (mathTimer <= 0) {
        clearInterval(mathInterval);
        mathActive = false;
        document.getElementById('math-start-btn').style.display = '';
        document.getElementById('math-start-btn').textContent = '▶ Play Again';
        document.getElementById('math-question').textContent = 'Time\'s up!';
        document.getElementById('math-options').innerHTML = '';
        App.recordScore('math', mathScore, 'pts');
        const res = document.getElementById('math-result');
        res.innerHTML = `<h4>🔢 ${mathScore} points!</h4><p>Max streak: ${mathStreak}🔥 — Your working memory and processing speed are getting stronger!</p>`;
        res.classList.remove('hidden');
      }
    }, 1000);
  }

  function nextMathQuestion() {
    if (!mathActive) return;
    const ops = ['+', '-', '×'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b;
    if (op === '+') { a = Math.floor(Math.random() * 50) + 1; b = Math.floor(Math.random() * 50) + 1; mathAnswer = a + b; }
    if (op === '-') { a = Math.floor(Math.random() * 50) + 20; b = Math.floor(Math.random() * a); mathAnswer = a - b; }
    if (op === '×') { a = Math.floor(Math.random() * 10) + 2; b = Math.floor(Math.random() * 10) + 2; mathAnswer = a * b; }

    document.getElementById('math-question').textContent = `${a} ${op} ${b} = ?`;

    const wrongs = new Set();
    while (wrongs.size < 3) {
      const w = mathAnswer + (Math.floor(Math.random() * 20) - 10);
      if (w !== mathAnswer && w >= 0) wrongs.add(w);
    }

    const opts = [mathAnswer, ...wrongs].sort(() => Math.random() - 0.5);
    const container = document.getElementById('math-options');
    container.innerHTML = '';
    opts.forEach(val => {
      const btn = document.createElement('button');
      btn.className = 'math-opt';
      btn.textContent = val;
      btn.addEventListener('click', () => checkMath(btn, val));
      container.appendChild(btn);
    });
  }

  function checkMath(btn, val) {
    if (!mathActive) return;
    const allBtns = document.querySelectorAll('.math-opt');
    allBtns.forEach(b => b.disabled = true);

    if (val === mathAnswer) {
      btn.classList.add('correct');
      mathScore += 10 + mathStreak * 2;
      mathStreak++;
      document.getElementById('math-score').textContent = mathScore;
      document.getElementById('math-streak').textContent = mathStreak;
    } else {
      btn.classList.add('wrong');
      allBtns.forEach(b => { if (parseInt(b.textContent) === mathAnswer) b.classList.add('correct'); });
      mathStreak = 0;
      document.getElementById('math-streak').textContent = mathStreak;
    }
    setTimeout(nextMathQuestion, 700);
  }

  // ═══════════════════════════════════════════════════════
  //  WORD ASSOCIATION
  // ═══════════════════════════════════════════════════════
  let wordScore = 0, wordQ = 0, wordActive = false;
  let wordQuestions = [];

  function startWords() {
    wordScore = 0; wordQ = 0; wordActive = true;
    wordQuestions = [...DATA.wordQuestions].sort(() => Math.random() - 0.5).slice(0, 10);
    document.getElementById('word-score').textContent = '0';
    document.getElementById('word-q').textContent = '0';
    document.getElementById('word-result').classList.add('hidden');
    document.getElementById('word-start-btn').style.display = 'none';
    nextWordQuestion();
  }

  function nextWordQuestion() {
    if (wordQ >= wordQuestions.length) {
      document.getElementById('word-start-btn').style.display = '';
      document.getElementById('word-start-btn').textContent = '▶ Play Again';
      document.getElementById('word-question').textContent = 'Done!';
      document.getElementById('word-options').innerHTML = '';
      App.recordScore('words', wordScore, '/10');
      const res = document.getElementById('word-result');
      res.innerHTML = `<h4>💬 ${wordScore}/10 correct!</h4><p>Semantic memory and language circuits are activating. Keep it up!</p>`;
      res.classList.remove('hidden');
      return;
    }

    const q = wordQuestions[wordQ];
    document.getElementById('word-q').textContent = wordQ + 1;
    document.getElementById('word-question').innerHTML = `
      <div style="font-size:36px;font-weight:800;color:var(--blue-dark);margin-bottom:6px">${q.word}</div>
      <div class="word-prompt">${q.prompt}</div>
    `;

    const container = document.getElementById('word-options');
    container.innerHTML = '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'word-opt';
      btn.textContent = opt;
      btn.addEventListener('click', () => checkWord(btn, i, q.correct));
      container.appendChild(btn);
    });
  }

  function checkWord(btn, selected, correct) {
    if (!wordActive) return;
    const allBtns = document.querySelectorAll('.word-opt');
    allBtns.forEach(b => b.disabled = true);

    if (selected === correct) {
      btn.classList.add('correct');
      wordScore++;
      document.getElementById('word-score').textContent = wordScore;
    } else {
      btn.classList.add('wrong');
      allBtns[correct].classList.add('correct');
    }

    wordQ++;
    setTimeout(nextWordQuestion, 900);
  }

  // ═══════════════════════════════════════════════════════
  //  REACTION TIME
  // ═══════════════════════════════════════════════════════
  let reactTimes = [], reactBest = Infinity, reactRound = 0;
  let reactState = 'idle', reactStartTime = 0, reactWaitTimeout = null;

  function startReaction() {
    reactTimes = []; reactBest = Infinity; reactRound = 0;
    document.getElementById('react-avg').textContent = '—';
    document.getElementById('react-best').textContent = '—';
    document.getElementById('react-round').textContent = '0';
    document.getElementById('react-result').classList.add('hidden');
    document.getElementById('react-start-btn').style.display = 'none';
    nextReactionRound();
  }

  function nextReactionRound() {
    if (reactRound >= 5) {
      const avg = Math.round(reactTimes.reduce((a,b)=>a+b,0) / reactTimes.length);
      App.recordScore('reaction', avg, 'ms avg');
      document.getElementById('react-start-btn').style.display = '';
      document.getElementById('react-start-btn').textContent = '▶ Try Again';
      setReactionTarget('waiting', 'See results below');
      const res = document.getElementById('react-result');
      let rating = avg < 250 ? '🚀 Excellent!' : avg < 350 ? '✅ Good' : avg < 500 ? '💪 Keep Practicing' : '🌱 You\'re improving';
      res.innerHTML = `<h4>${rating}</h4><p>Average: <strong>${avg}ms</strong> | Best: <strong>${reactBest}ms</strong><br>Processing speed improves with each session!</p>`;
      res.classList.remove('hidden');
      return;
    }

    reactRound++;
    document.getElementById('react-round').textContent = reactRound;
    reactState = 'waiting';
    setReactionTarget('ready', 'Get ready...');

    const delay = 1500 + Math.random() * 3000;
    reactWaitTimeout = setTimeout(() => {
      reactState = 'go';
      reactStartTime = Date.now();
      setReactionTarget('go', 'TAP NOW!');
    }, delay);
  }

  function reactTap() {
    if (reactState === 'go') {
      const time = Date.now() - reactStartTime;
      reactTimes.push(time);
      if (time < reactBest) { reactBest = time; document.getElementById('react-best').textContent = reactBest; }
      const avg = Math.round(reactTimes.reduce((a,b)=>a+b,0) / reactTimes.length);
      document.getElementById('react-avg').textContent = avg;
      reactState = 'idle';
      setReactionTarget('waiting', `${time}ms ✓`);
      setTimeout(nextReactionRound, 800);
    } else if (reactState === 'waiting') {
      clearTimeout(reactWaitTimeout);
      setReactionTarget('miss', 'Too early! Wait...');
      reactState = 'idle';
      setTimeout(nextReactionRound, 1200);
    }
  }

  function setReactionTarget(state, text) {
    const el = document.getElementById('reaction-target');
    el.className = `reaction-target ${state}`;
    document.getElementById('reaction-text').textContent = text;
  }

  // Init memory board on load
  function init() {
    resetMemory();
  }

  return { showGame, resetMemory, startAttention, startMath, startWords, startReaction, reactTap, init };

})();
