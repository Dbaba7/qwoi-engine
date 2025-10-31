/**
 * A simple physics utility for AABB collision detection.
 */
export default class Physics {
  /**
   * Checks for AABB collision between two sprites.
   * @param {Sprite} spriteA - The first sprite.
   * @param {Sprite} spriteB - The second sprite.
   * @returns {boolean} True if the sprites are colliding, false otherwise.
   */
  static checkCollision(spriteA, spriteB) {
    const boxA = spriteA.getBoundingBox();
    const boxB = spriteB.getBoundingBox();

    return (
      boxA.x < boxB.x + boxB.width &&
      boxA.x + boxA.width > boxB.x &&
      boxA.y < boxB.y + boxB.height &&
      boxA.y + boxA.height > boxB.y
    );
  }
}
