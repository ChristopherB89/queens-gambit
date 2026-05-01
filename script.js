/* =====================================================
   QUEEN'S GAMBIT — Interactive Chess Board Logic
   ===================================================== */

// ── PIECE UNICODE ──
const PIECES = {
  wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
  wK2: '♔', wR2: '♖', wB2: '♗', wN2: '♘',
  bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟',
};

// ── STARTING BOARD ──
// 8 rows × 8 cols, row 0 = rank 8 (black back rank), row 7 = rank 1 (white back rank)
function startingBoard() {
  return [
    ['bR','bN','bB','bQ','bK','bB','bN','bR'],
    ['bP','bP','bP','bP','bP','bP','bP','bP'],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    ['wP','wP','wP','wP','wP','wP','wP','wP'],
    ['wR','wN','wB','wQ','wK','wB','wN','wR'],
  ];
}

// ── PIECE SYMBOL LOOKUP ──
function pieceSymbol(p) {
  if (!p) return '';
  const map = {
    wK:'♔',wQ:'♕',wR:'♖',wB:'♗',wN:'♘',wP:'♙',
    bK:'♚',bQ:'♛',bR:'♜',bB:'♝',bN:'♞',bP:'♟',
  };
  return map[p] || '';
}

// ── APPLY A MOVE TO A BOARD (returns new board) ──
// move = { from: [r,c], to: [r,c], place?: piece, remove?: [r,c] }
function applyMove(board, move) {
  const b = board.map(r => r.slice());
  const piece = b[move.from[0]][move.from[1]];
  b[move.from[0]][move.from[1]] = null;
  b[move.to[0]][move.to[1]] = piece;
  if (move.remove) b[move.remove[0]][move.remove[1]] = null;
  return b;
}

// ── VARIATIONS DATA ──
// Each step: { san, move: {from,to}, explanation }
// from/to: [row, col]  (row 0 = rank 8)
const VARIATIONS = {

  main: {
    title: "Queen's Gambit — Main Line",
    steps: [
      {
        san: 'Start',
        move: null,
        explanation: "The starting position. White controls all the pawns and pieces in their standard starting squares. The game is about to begin.",
      },
      {
        san: '1. d4',
        move: { from:[6,3], to:[4,3] },
        explanation: "White's first move: pawn to d4. This stakes a claim in the center immediately. The d4 pawn controls the key e5 and c5 squares, beginning White's fight for central domination.",
      },
      {
        san: '1... d5',
        move: { from:[1,3], to:[3,3] },
        explanation: "Black mirrors White with d5. This is the symmetric and most classical reply — Black also fights for the center and refuses to cede ground immediately.",
      },
      {
        san: '2. c4',
        move: { from:[6,2], to:[4,2] },
        explanation: "The Queen's Gambit! White offers the c4 pawn to Black. If taken, White will gain even more central control. This is not a true sacrifice — White can almost always recover the pawn with advantage.",
      },
    ],
  },

  accepted: {
    title: "Queen's Gambit Accepted (QGA)",
    steps: [
      {
        san: 'Start',
        move: null,
        explanation: "Starting position before the Queen's Gambit Accepted variation begins.",
      },
      {
        san: '1. d4',
        move: { from:[6,3], to:[4,3] },
        explanation: "White opens with d4, staking a claim in the center.",
      },
      {
        san: '1... d5',
        move: { from:[1,3], to:[3,3] },
        explanation: "Black counters symmetrically with d5.",
      },
      {
        san: '2. c4',
        move: { from:[6,2], to:[4,2] },
        explanation: "White plays c4 — the Queen's Gambit is offered.",
      },
      {
        san: '2... dxc4',
        move: { from:[3,3], to:[4,2], remove:[4,2] },
        explanation: "Black ACCEPTS the gambit, capturing on c4. Now Black has an extra pawn, but White gets a powerful center. White will regain this pawn while gaining development and space.",
      },
      {
        san: '3. e3',
        move: { from:[6,4], to:[5,4] },
        explanation: "White plays e3, opening lines for the bishop to go to d3 or e2 and preparing to recapture the c4 pawn. This is a solid, classic approach.",
      },
      {
        san: '3... Nf6',
        move: { from:[0,6], to:[2,5] },
        explanation: "Black develops the knight to f6, attacking White's e4 square and preparing to castle kingside. Development and king safety are Black's priorities here.",
      },
      {
        san: '4. Bxc4',
        move: { from:[7,5], to:[4,2] },
        explanation: "White recaptures the gambit pawn with the bishop. White has full central control with the d4 pawn and now a powerful bishop pointing at f7 — a classic QGA position with a slight White advantage.",
      },
    ],
  },

  declined: {
    title: "Queen's Gambit Declined (QGD)",
    steps: [
      {
        san: 'Start',
        move: null,
        explanation: "The Queen's Gambit Declined — one of the most classical and respected responses in chess.",
      },
      {
        san: '1. d4',
        move: { from:[6,3], to:[4,3] },
        explanation: "White opens with d4.",
      },
      {
        san: '1... d5',
        move: { from:[1,3], to:[3,3] },
        explanation: "Black responds with d5.",
      },
      {
        san: '2. c4',
        move: { from:[6,2], to:[4,2] },
        explanation: "White offers the Queen's Gambit.",
      },
      {
        san: '2... e6',
        move: { from:[1,4], to:[2,4] },
        explanation: "Black DECLINES with e6. This is the classical, solid approach. Black reinforces the d5 pawn and prepares to develop the kingside. However, the light-squared bishop on c8 is temporarily blocked — a key theme for both sides.",
      },
      {
        san: '3. Nc3',
        move: { from:[7,1], to:[5,2] },
        explanation: "White develops the knight to c3, supporting the center and preparing for more piece activity. This is part of White's plan to maintain central pressure.",
      },
      {
        san: '3... Nf6',
        move: { from:[0,6], to:[2,5] },
        explanation: "Black brings out the kingside knight, fighting for control of e4 and preparing to castle. Both sides are developing naturally.",
      },
      {
        san: '4. Bg5',
        move: { from:[7,5], to:[3,6] },
        explanation: "White pins Black's knight to the queen with Bg5 — a key QGD move! This pin puts pressure on Black's defense of d5. Black must decide how to handle the pin, leading to rich, strategic play.",
      },
    ],
  },

  slav: {
    title: "Slav Defense",
    steps: [
      {
        san: 'Start',
        move: null,
        explanation: "The Slav Defense — one of the most solid and popular responses to the Queen's Gambit.",
      },
      {
        san: '1. d4',
        move: { from:[6,3], to:[4,3] },
        explanation: "White opens with d4.",
      },
      {
        san: '1... d5',
        move: { from:[1,3], to:[3,3] },
        explanation: "Black responds with d5.",
      },
      {
        san: '2. c4',
        move: { from:[6,2], to:[4,2] },
        explanation: "White offers the Queen's Gambit.",
      },
      {
        san: '2... c6',
        move: { from:[1,2], to:[2,2] },
        explanation: "The Slav! Black supports d5 with c6 instead of e6. The key advantage: Black's light-squared bishop is NOT locked in. It can later go to f5 or g4 for active play. This is one of the most sound defenses in all of chess.",
      },
      {
        san: '3. Nf3',
        move: { from:[7,6], to:[5,5] },
        explanation: "White develops the knight to f3, adding pressure to d4 and preparing further development. White avoids committing the c-pawn yet.",
      },
      {
        san: '3... Nf6',
        move: { from:[0,6], to:[2,5] },
        explanation: "Black mirrors with Nf6 — natural development, fighting for the center and preparing to castle.",
      },
      {
        san: '4. Nc3',
        move: { from:[7,1], to:[5,2] },
        explanation: "White develops the second knight, completing a full central battle setup. Both sides now have strong central footholds. The Slav gives Black counterplay the Queen's Gambit Declined sometimes lacks.",
      },
      {
        san: '4... dxc4',
        move: { from:[3,3], to:[4,2], remove:[4,2] },
        explanation: "Black takes the gambit pawn! In the Slav, this works better than in the QGA because c6 protects b5, meaning Black can hold onto the pawn longer with ...b5. A sharp, principled line begins.",
      },
    ],
  },
};

// ── STATE ──
let currentVariation = 'main';
let currentStep = 0;
let boardStates = [];

// ── COMPUTE BOARD STATES FOR A VARIATION ──
function computeBoardStates(variationKey) {
  const variation = VARIATIONS[variationKey];
  const states = [];
  let board = startingBoard();
  states.push({ board: board.map(r=>r.slice()), highlight: [] });

  for (let i = 1; i < variation.steps.length; i++) {
    const step = variation.steps[i];
    if (step.move) {
      board = applyMove(board, step.move);
    }
    states.push({
      board: board.map(r=>r.slice()),
      highlight: step.move ? [step.move.from, step.move.to] : [],
    });
  }
  return states;
}

// ── RENDER CHESSBOARD ──
function renderBoard(state) {
  const board = document.getElementById('chessboard');
  if (!board) return;
  board.innerHTML = '';

  const highlightSet = new Set(
    (state.highlight || []).map(([r,c]) => `${r},${c}`)
  );

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const cell = document.createElement('div');
      const isLight = (row + col) % 2 === 0;
      cell.className = `cell ${isLight ? 'light' : 'dark'}`;

      if (highlightSet.has(`${row},${col}`)) {
        cell.classList.add('highlighted');
      }

      const piece = state.board[row][col];
      if (piece) {
        const span = document.createElement('span');
        span.className = 'piece';
        span.textContent = pieceSymbol(piece);
        cell.appendChild(span);
      }

      board.appendChild(cell);
    }
  }
}

// ── RENDER MINI HERO BOARD ──
function renderMiniBoard() {
  const mini = document.getElementById('heroBoardPreview');
  if (!mini) return;
  mini.innerHTML = '';

  // Show QG position after 2.c4
  const board = startingBoard();
  // Apply d4
  let b = applyMove(board, { from:[6,3], to:[4,3] });
  // Apply d5
  b = applyMove(b, { from:[1,3], to:[3,3] });
  // Apply c4
  b = applyMove(b, { from:[6,2], to:[4,2] });

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const cell = document.createElement('div');
      const isLight = (row + col) % 2 === 0;
      cell.className = `mini-cell ${isLight ? 'light' : 'dark'}`;
      const piece = b[row][col];
      if (piece) cell.textContent = pieceSymbol(piece);
      mini.appendChild(cell);
    }
  }
}

// ── RENDER MOVE LIST ──
function renderMoveList() {
  const container = document.getElementById('moveList');
  if (!container) return;
  container.innerHTML = '';

  const variation = VARIATIONS[currentVariation];
  let moveNum = 1;

  for (let i = 0; i < variation.steps.length; i++) {
    const step = variation.steps[i];
    if (i === 0) {
      // "Start" pill
      const pill = document.createElement('span');
      pill.className = `move-pill${i === currentStep ? ' active' : ''}`;
      pill.textContent = 'Start';
      pill.dataset.step = i;
      pill.addEventListener('click', () => goToStep(i));
      container.appendChild(pill);
      continue;
    }

    // Determine if white or black move
    const isWhite = (i % 2 === 1); // step 1 = white, step 2 = black, etc.
    if (isWhite) {
      const numSpan = document.createElement('span');
      numSpan.className = 'move-pill move-number';
      numSpan.textContent = `${moveNum}.`;
      container.appendChild(numSpan);
    }

    const pill = document.createElement('span');
    pill.className = `move-pill${i === currentStep ? ' active' : ''}`;
    // Strip move number prefix like "1. d4" → "d4"
    pill.textContent = step.san.replace(/^\d+\.\.\.\s*|^\d+\.\s*/, '');
    pill.dataset.step = i;
    pill.addEventListener('click', () => goToStep(i));
    container.appendChild(pill);

    if (!isWhite) moveNum++;
  }
}

// ── UPDATE MOVE INFO PANEL ──
function updateInfoPanel() {
  const variation = VARIATIONS[currentVariation];
  const step = variation.steps[currentStep];

  const labelEl = document.getElementById('currentMoveLabel');
  const explEl  = document.getElementById('moveExplanation');
  const titleEl = document.getElementById('variationTitle');

  if (titleEl) titleEl.textContent = variation.title;

  if (labelEl) labelEl.textContent = currentStep === 0 ? 'Starting Position' : step.san;
  if (explEl)  explEl.textContent  = step.explanation;
}

// ── NAVIGATION ──
function goToStep(step) {
  const max = VARIATIONS[currentVariation].steps.length - 1;
  currentStep = Math.max(0, Math.min(max, step));
  renderBoard(boardStates[currentStep]);
  renderMoveList();
  updateInfoPanel();
}

// ── SWITCH VARIATION ──
function switchVariation(key) {
  currentVariation = key;
  currentStep = 0;
  boardStates = computeBoardStates(key);
  renderBoard(boardStates[0]);
  renderMoveList();
  updateInfoPanel();
}

// ── COORD LABELS ──
function renderCoordLabels() {
  const ranks = document.getElementById('rankLabels');
  const files = document.getElementById('fileLabels');

  if (ranks) {
    ranks.innerHTML = '';
    for (let r = 8; r >= 1; r--) {
      const span = document.createElement('span');
      span.textContent = r;
      ranks.appendChild(span);
    }
  }

  if (files) {
    files.innerHTML = '';
    ['a','b','c','d','e','f','g','h'].forEach(f => {
      const span = document.createElement('span');
      span.textContent = f;
      files.appendChild(span);
    });
  }
}

// ── KEYBOARD NAV ──
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goToStep(currentStep + 1);
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   goToStep(currentStep - 1);
});

// ── INTERSECTION OBSERVER (animate sections in) ──
function observeSections() {
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(24px)';
    s.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(s);
  });
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  // Hero board
  renderMiniBoard();

  // Coord labels
  renderCoordLabels();

  // Main board
  boardStates = computeBoardStates(currentVariation);
  renderBoard(boardStates[0]);
  renderMoveList();
  updateInfoPanel();

  // Control buttons
  document.getElementById('btnStart').addEventListener('click', () => goToStep(0));
  document.getElementById('btnPrev').addEventListener('click', () => goToStep(currentStep - 1));
  document.getElementById('btnNext').addEventListener('click', () => goToStep(currentStep + 1));
  document.getElementById('btnEnd').addEventListener('click', () => goToStep(VARIATIONS[currentVariation].steps.length - 1));

  // Variation tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      switchVariation(btn.dataset.variation);
    });
  });

  // Section animations
  observeSections();
});
