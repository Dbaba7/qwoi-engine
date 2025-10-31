import InputManager from '../input/InputManager.js';

/**
 * The main Qwoi engine class.
 */
export default class Qwoi {
  /**
   * Creates a new Qwoi engine instance.
   * @param {HTMLCanvasElement} canvas - The canvas element to render to.
   */
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.isRunning = false;
    this.lastTime = 0;

    this.sceneManager = null;
    this.assetManager = null;
    this.inputManager = new InputManager();
  }

  /**
   * Starts the game loop.
   */
  start() {
    this.isRunning = true;
    this.lastTime = performance.now();
    this.gameLoop();
  }

  /**
   * Stops the game loop.
   */
  stop() {
    this.isRunning = false;
  }

  /**
   * The main game loop.
   * @param {number} timestamp - The current timestamp.
   */
  gameLoop(timestamp) {
    if (!this.isRunning) {
      return;
    }

    const deltaTime = (timestamp - this.lastTime) / 1000;
    this.lastTime = timestamp;

    this.update(deltaTime);
    this.draw();

    requestAnimationFrame(this.gameLoop.bind(this));
  }

  /**
   * Updates the game state.
   * @param {number} deltaTime - The time since the last frame.
   */
  update(deltaTime) {
    if (this.sceneManager) {
      this.sceneManager.update(deltaTime, this.inputManager);
    }
  }

  /**
   * Draws the game to the canvas.
   */
  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (this.sceneManager) {
      this.sceneManager.draw(this.ctx);
    }
  }
}
