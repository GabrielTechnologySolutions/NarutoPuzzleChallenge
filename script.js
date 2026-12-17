const puzzle = document.getElementById("puzzle");
const shuffleBtn = document.getElementById("shuffle");
const showBtn = document.getElementById("show");

const ROWS = 5;
const COLS = 5;  // 5x5 = 25 pieces
const PIECE_SIZE = 160; // piece size in pixels
let pieces = [];

// Create puzzle pieces
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    const piece = document.createElement("div");
    piece.classList.add("piece");
    piece.style.backgroundPosition = `-${c * PIECE_SIZE}px -${r * PIECE_SIZE}px`;
    piece.dataset.row = r;
    piece.dataset.col = c;
    piece.style.top = `${r * PIECE_SIZE}px`;
    piece.style.left = `${c * PIECE_SIZE}px`;

    puzzle.appendChild(piece);
    pieces.push(piece);

    // Drag and Drop
    piece.addEventListener('mousedown', dragStart);
  }
}

let draggedPiece = null;
let offsetX, offsetY;

function dragStart(e) {
  draggedPiece = e.target;
  offsetX = e.clientX - draggedPiece.offsetLeft;
  offsetY = e.clientY - draggedPiece.offsetTop;
  draggedPiece.style.cursor = 'grabbing';
  document.addEventListener('mousemove', dragMove);
  document.addEventListener('mouseup', dragEnd);
}

function dragMove(e) {
  if (!draggedPiece) return;
  draggedPiece.style.top = `${e.clientY - offsetY}px`;
  draggedPiece.style.left = `${e.clientX - offsetX}px`;
}

function dragEnd(e) {
  if (!draggedPiece) return;
  // Snap to grid
  const row = Math.round(draggedPiece.offsetTop / PIECE_SIZE);
  const col = Math.round(draggedPiece.offsetLeft / PIECE_SIZE);
  draggedPiece.style.top = `${row * PIECE_SIZE}px`;
  draggedPiece.style.left = `${col * PIECE_SIZE}px`;

  draggedPiece.style.cursor = 'grab';
  draggedPiece = null;
  document.removeEventListener('mousemove', dragMove);
  document.removeEventListener('mouseup', dragEnd);
}

// Shuffle pieces inside the container
shuffleBtn.addEventListener('click', () => {
  pieces.forEach(piece => {
    const top = Math.floor(Math.random() * ROWS) * PIECE_SIZE;
    const left = Math.floor(Math.random() * COLS) * PIECE_SIZE;
    piece.style.top = top + 'px';
    piece.style.left = left + 'px';
  });
});

// Show complete image
showBtn.addEventListener('click', () => {
  pieces.forEach(piece => {
    const r = parseInt(piece.dataset.row);
    const c = parseInt(piece.dataset.col);
    piece.style.top = `${r * PIECE_SIZE}px`;
    piece.style.left = `${c * PIECE_SIZE}px`;
  });
});