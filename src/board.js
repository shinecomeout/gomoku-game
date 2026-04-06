import { BOARD_SIZE, BLACK, WHITE } from './game.js';

export class BoardRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cellSize = 36;
    this.stoneRadius = 15;
    this.padding = 30;

    // Set canvas size
    const size = BOARD_SIZE * this.cellSize + this.padding * 2;
    this.canvas.width = size;
    this.canvas.height = size;

    // Pre-calculate star points (tianyuan and ji in Go terms)
    this.starPoints = this.calculateStarPoints();
  }

  calculateStarPoints() {
    // 9 star points at traditional Go board positions
    const positions = [3, 7, 11];
    const points = [];
    for (const x of positions) {
      for (const y of positions) {
        points.push({ x, y });
      }
    }
    return points;
  }

  clear() {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  drawBoard() {
    const { ctx, cellSize, padding } = this;

    // Draw background
    ctx.fillStyle = '#DEB887'; // Wood color
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw grid lines
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;

    for (let i = 0; i < BOARD_SIZE; i++) {
      const pos = padding + i * cellSize;

      // Vertical lines
      ctx.beginPath();
      ctx.moveTo(pos, padding);
      ctx.lineTo(pos, padding + (BOARD_SIZE - 1) * cellSize);
      ctx.stroke();

      // Horizontal lines
      ctx.beginPath();
      ctx.moveTo(padding, pos);
      ctx.lineTo(padding + (BOARD_SIZE - 1) * cellSize, pos);
      ctx.stroke();
    }

    // Draw star points
    ctx.fillStyle = '#000';
    for (const { x, y } of this.starPoints) {
      ctx.beginPath();
      ctx.arc(
        padding + x * cellSize,
        padding + y * cellSize,
        4,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  drawStone(x, y, player, isWinning = false) {
    const { ctx, cellSize, stoneRadius, padding } = this;
    const cx = padding + x * cellSize;
    const cy = padding + y * cellSize;

    // Draw shadow
    ctx.beginPath();
    ctx.arc(cx + 2, cy + 2, stoneRadius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fill();

    // Draw stone
    ctx.beginPath();
    ctx.arc(cx, cy, stoneRadius, 0, Math.PI * 2);
    if (player === BLACK) {
      ctx.fillStyle = '#000';
    } else {
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1;
    }
    ctx.fill();
    if (player === WHITE) {
      ctx.stroke();
    }

    // Highlight winning stones
    if (isWinning) {
      ctx.beginPath();
      ctx.arc(cx, cy, stoneRadius + 3, 0, Math.PI * 2);
      ctx.strokeStyle = '#0f0';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }

  render(game) {
    this.clear();
    this.drawBoard();

    // Draw all stones
    const winningSet = new Set(
      game.winningCells.map(({ x, y }) => `${x},${y}`)
    );

    for (let y = 0; y < BOARD_SIZE; y++) {
      for (let x = 0; x < BOARD_SIZE; x++) {
        const cell = game.getCell(x, y);
        if (cell !== null) {
          const isWinning = winningSet.has(`${x},${y}`);
          this.drawStone(x, y, cell, isWinning);
        }
      }
    }
  }

  getBoardPosition(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left - this.padding;
    const y = clientY - rect.top - this.padding;

    const cellX = Math.round(x / this.cellSize);
    const cellY = Math.round(y / this.cellSize);

    if (cellX >= 0 && cellX < BOARD_SIZE && cellY >= 0 && cellY < BOARD_SIZE) {
      return { x: cellX, y: cellY };
    }
    return null;
  }
}
