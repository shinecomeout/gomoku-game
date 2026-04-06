// Game constants
const BOARD_SIZE = 15;
const EMPTY = 0;
const BLACK = 1;
const WHITE = 2;

// Directions for win detection: horizontal, vertical, diagonal down-right, diagonal up-right
const DIRECTIONS = [
  { dx: 1, dy: 0 },   // horizontal
  { dx: 0, dy: 1 },   // vertical
  { dx: 1, dy: 1 },   // diagonal down-right
  { dx: 1, dy: -1 }   // diagonal up-right
];

export { BOARD_SIZE, EMPTY, BLACK, WHITE, DIRECTIONS };

export class GomokuGame {
  constructor() {
    this.reset();
  }

  reset() {
    // Initialize 15x15 board with empty cells
    this.board = Array.from({ length: BOARD_SIZE }, () =>
      Array(BOARD_SIZE).fill(EMPTY)
    );
    this.currentPlayer = BLACK;
    this.gameOver = false;
    this.winner = null;
    this.winningCells = [];
  }

  getCell(x, y) {
    if (x < 0 || x >= BOARD_SIZE || y < 0 || y >= BOARD_SIZE) {
      return null;
    }
    return this.board[y][x];
  }

  placeStone(x, y) {
    // Check if move is valid
    if (this.gameOver || x < 0 || x >= BOARD_SIZE || y < 0 || y >= BOARD_SIZE) {
      return false;
    }
    if (this.board[y][x] !== EMPTY) {
      return false;
    }

    // Place the stone
    this.board[y][x] = this.currentPlayer;

    // Check for win
    if (this.checkWin(x, y)) {
      this.gameOver = true;
      this.winner = this.currentPlayer;
    } else {
      // Switch player
      this.currentPlayer = this.currentPlayer === BLACK ? WHITE : BLACK;
    }

    return true;
  }

  checkWin(x, y) {
    const player = this.board[y][x];

    for (const { dx, dy } of DIRECTIONS) {
      let count = 1;
      const cells = [{ x, y }];

      // Count in positive direction
      let nx = x + dx;
      let ny = y + dy;
      while (nx >= 0 && nx < BOARD_SIZE && ny >= 0 && ny < BOARD_SIZE && this.board[ny][nx] === player) {
        count++;
        cells.push({ x: nx, y: ny });
        nx += dx;
        ny += dy;
      }

      // Count in negative direction
      nx = x - dx;
      ny = y - dy;
      while (nx >= 0 && nx < BOARD_SIZE && ny >= 0 && ny < BOARD_SIZE && this.board[ny][nx] === player) {
        count++;
        cells.push({ x: nx, y: ny });
        nx -= dx;
        ny -= dy;
      }

      // Check if we have 5 in a row
      if (count >= 5) {
        this.winningCells = cells;
        return true;
      }
    }

    return false;
  }

  isFull() {
    for (let y = 0; y < BOARD_SIZE; y++) {
      for (let x = 0; x < BOARD_SIZE; x++) {
        if (this.board[y][x] === EMPTY) {
          return false;
        }
      }
    }
    return true;
  }
}
