import { BLACK, WHITE } from './game.js';

export class GameUI {
  constructor(game, boardRenderer, onUpdate) {
    this.game = game;
    this.boardRenderer = boardRenderer;
    this.onUpdate = onUpdate;

    this.statusElement = document.getElementById('status');
    this.restartButton = document.getElementById('restart');

    this.bindEvents();
  }

  bindEvents() {
    const { canvas } = this.boardRenderer;

    canvas.addEventListener('click', (e) => {
      if (this.game.gameOver) return;

      const pos = this.boardRenderer.getBoardPosition(e.clientX, e.clientY);
      if (!pos) return;

      const { x, y } = pos;
      const success = this.game.placeStone(x, y);

      if (success) {
        this.boardRenderer.render(this.game);
        this.updateStatus();
        this.onUpdate?.();
      }
    });

    this.restartButton.addEventListener('click', () => {
      this.game.reset();
      this.boardRenderer.render(this.game);
      this.updateStatus();
      this.onUpdate?.();
    });
  }

  updateStatus() {
    if (this.game.gameOver) {
      const winner = this.game.winner === BLACK ? '黑方' : '白方';
      this.statusElement.textContent = `游戏结束！${winner}获胜！`;
      this.statusElement.className = 'status winner';
    } else if (this.game.isFull()) {
      this.statusElement.textContent = '游戏结束！平局！';
      this.statusElement.className = 'status draw';
    } else {
      const player = this.game.currentPlayer === BLACK ? '黑方' : '白方';
      this.statusElement.textContent = `当前回合：${player}`;
      this.statusElement.className = 'status';
    }
  }

  initialRender() {
    this.boardRenderer.render(this.game);
    this.updateStatus();
  }
}
