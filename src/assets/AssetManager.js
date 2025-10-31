/**
 * Manages game assets.
 */
export default class AssetManager {
  constructor() {
    this.assets = new Map();
    this.promises = [];
  }

  /**
   * Preloads an image.
   * @param {string} name - The name of the image.
   * @param {string} src - The source URL of the image.
   */
  loadImage(name, src) {
    const promise = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.assets.set(name, img);
        resolve(img);
      };
      img.onerror = reject;
      img.src = src;
    });
    this.promises.push(promise);
  }

  /**
   * Waits for all assets to be preloaded.
   * @returns {Promise<void>} A promise that resolves when all assets are loaded.
   */
  preload() {
    return Promise.all(this.promises);
  }

  /**
   * Gets an asset by name.
   * @param {string} name - The name of the asset.
   * @returns {*} The asset.
   */
  get(name) {
    return this.assets.get(name);
  }
}
