/**
 * Manages game scenes.
 */
export default class SceneManager {
  constructor() {
    this.scenes = new Map();
    this.currentScene = null;
  }

  /**
   * Adds a scene to the manager.
   * @param {string} name - The name of the scene.
   * @param {object} scene - The scene object.
   */
  add(name, scene) {
    this.scenes.set(name, scene);
  }

  /**
   * Switches to a different scene.
   * @param {string} name - The name of the scene to switch to.
   */
  switchTo(name) {
    if (this.scenes.has(name)) {
      if (this.currentScene && this.currentScene.exit) {
        this.currentScene.exit();
      }
      this.currentScene = this.scenes.get(name);
      if (this.currentScene.enter) {
        this.currentScene.enter();
      }
    }
  }

  /**
   * Updates the current scene.
   * @param {number} deltaTime - The time since the last frame.
   * @param {InputManager} inputManager - The input manager.
   */
  update(deltaTime, inputManager) {
    if (this.currentScene && this.currentScene.update) {
      this.currentScene.update(deltaTime, inputManager);
    }
  }

  /**
   * Draws the current scene.
   * @param {CanvasRenderingContext2D} ctx - The rendering context.
   */
  draw(ctx) {
    if (this.currentScene && this.currentScene.draw) {
      this.currentScene.draw(ctx);
    }
  }
}
