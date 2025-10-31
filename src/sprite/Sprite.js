/**
 * A basic sprite class.
 */
export default class Sprite {
  /**
   * Creates a new sprite.
   * @param {Image} image - The image to use for the sprite.
   * @param {number} x - The x-coordinate of the sprite.
   * @param {number} y - The y-coordinate of the sprite.
   */
  constructor(image, x, y) {
    this.image = image;
    this.x = x;
    this.y = y;
    this.width = image.width;
    this.height = image.height;
  }

  /**
   * Updates the sprite.
   * @param {number} deltaTime - The time since the last frame.
   */
  update(deltaTime) {
    // To be implemented by subclasses
  }

  /**
   * Draws the sprite to the canvas.
   * @param {CanvasRenderingContext2D} ctx - The rendering context.
   */
  draw(ctx) {
    ctx.drawImage(this.image, this.x, this.y);
  }

  /**
   * Gets the bounding box of the sprite.
   * @returns {{x: number, y: number, width: number, height: number}} The bounding box.
   */
  getBoundingBox() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height,
    };
  }
}
