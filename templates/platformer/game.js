import Qwoi from '../../src/core/Qwoi.js';
import SceneManager from '../../src/scene/SceneManager.js';
import AssetManager from '../../src/assets/AssetManager.js';
import Sprite from '../../src/sprite/Sprite.js';
import Physics from '../../src/physics/Physics.js';

class Player extends Sprite {
  constructor(image, x, y) {
    super(image, x, y);
    this.vx = 0;
    this.vy = 0;
    this.speed = 200;
    this.gravity = 800;
    this.jumpForce = 400;
    this.isGrounded = false;
  }

  update(deltaTime, input) {
    // Horizontal movement
    if (input.isKeyDown('ArrowLeft')) {
      this.vx = -this.speed;
    } else if (input.isKeyDown('ArrowRight')) {
      this.vx = this.speed;
    } else {
      this.vx = 0;
    }

    // Jumping
    if (input.isKeyDown('Space') && this.isGrounded) {
      this.vy = -this.jumpForce;
      this.isGrounded = false;
    }

    // Apply gravity
    this.vy += this.gravity * deltaTime;

    // Update position
    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;
  }
}

class Platform extends Sprite {
  constructor(image, x, y) {
    super(image, x, y);
  }
}

class GameScene {
  constructor(assetManager) {
    this.assetManager = assetManager;
    this.player = null;
    this.platforms = [];
  }

  enter() {
    const playerImg = this.assetManager.get('player');
    const platformImg = this.assetManager.get('platform');

    if (!playerImg || !platformImg) {
      console.error("Assets not loaded before scene entered!");
      return;
    }

    this.player = new Player(playerImg, 100, 100);
    this.platforms = [
      new Platform(platformImg, 0, 500),
      new Platform(platformImg, 200, 400),
      new Platform(platformImg, 400, 300),
    ];
  }

  update(deltaTime, input) {
    if (this.player) {
      this.player.update(deltaTime, input);

      // Collision detection
      this.player.isGrounded = false;
      this.platforms.forEach(platform => {
        if (Physics.checkCollision(this.player, platform) && this.player.vy >= 0) {

          // a small buffer to prevent getting stuck in the platform
          const previousPlayerBottom = this.player.y + this.player.height - this.player.vy * deltaTime;
          if (previousPlayerBottom <= platform.y) {
            this.player.y = platform.y - this.player.height;
            this.player.vy = 0;
            this.player.isGrounded = true;
          }
        }
      });
    }
  }

  draw(ctx) {
    ctx.fillStyle = '#4a4a4a';
    ctx.fillRect(0, 0, 800, 600);

    if (this.player) {
      this.player.draw(ctx);
    }
    this.platforms.forEach(p => p.draw(ctx));
  }
}


const canvas = document.getElementById('game-canvas');
canvas.width = 800;
canvas.height = 600;

const engine = new Qwoi(canvas);
const sceneManager = new SceneManager();
const assetManager = new AssetManager();

engine.sceneManager = sceneManager;

assetManager.loadImage('player', '/templates/platformer/assets/player.png');
assetManager.loadImage('platform', '/templates/platformer/assets/platform.png');

assetManager.preload().then(() => {
  const gameScene = new GameScene(assetManager);
  sceneManager.add('game', gameScene);
  sceneManager.switchTo('game');
  engine.start();
}).catch(error => {
  console.error("Failed to preload assets:", error);
});
