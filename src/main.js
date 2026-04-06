import { GomokuGame } from './game.js';
import { BoardRenderer } from './board.js';
import { GameUI } from './ui.js';

function init() {
  const canvas = document.getElementById('board');
  const game = new GomokuGame();
  const boardRenderer = new BoardRenderer(canvas);
  const ui = new GameUI(game, boardRenderer);

  ui.initialRender();
}

document.addEventListener('DOMContentLoaded', init);
