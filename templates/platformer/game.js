import Qwoi from '../../src/core/Qwoi.js';
import SceneManager from '../../src/scene/SceneManager.js';
import AssetManager from '../../src/assets/AssetManager.js';
import Sprite from '../../src/sprite/Sprite.js';

class Player extends Sprite {
  constructor(image, x, y) {
    super(image, x, y);
    this.vy = 0;
    this.gravity = 0.5;
  }

  update(deltaTime) {
    this.vy += this.gravity;
    this.y += this.vy;

    // simple ground check
    if (this.y > 400) {
      this.y = 400;
      this.vy = 0;
    }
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
      new Platform(platformImg, 200, 500),
      new Platform(platformImg, 400, 500),
    ];
  }

  update(deltaTime) {
    if (this.player) {
      this.player.update(deltaTime);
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
