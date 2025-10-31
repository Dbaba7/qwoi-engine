/**
 * Manages keyboard input.
 */
export default class InputManager {
  constructor() {
    this.keys = new Set();

    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);

    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
  }

  /**
   * Handles the keydown event.
   * @param {KeyboardEvent} event - The keyboard event.
   */
  handleKeyDown(event) {
    this.keys.add(event.code);
  }

  /**
   * Handles the keyup event.
   * @param {KeyboardEvent} event - The keyboard event.
   */
  handleKeyUp(event) {
    this.keys.delete(event.code);
  }

  /**
   * Checks if a key is currently pressed.
   * @param {string} key - The key code to check.
   * @returns {boolean} True if the key is pressed, false otherwise.
   */
  isKeyDown(key) {
    return this.keys.has(key);
  }

  /**
   * Removes the event listeners.
   */
  destroy() {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
  }
}
