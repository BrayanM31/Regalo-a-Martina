import BootScene from './scenes/BootScene.js';

const config = {
  type: Phaser.AUTO,        // Usa WebGL si puede, si no Canvas.
  parent: 'game',           // Se monta dentro del <div id="game">.
  width: 480,               // Resolución base baja, estilo pixel art...
  height: 270,              // ...en proporción 16:9.
  pixelArt: true,           // No suaviza los píxeles al escalar.
  backgroundColor: '#1a1626',
  scale: {
    mode: Phaser.Scale.FIT,             // Escala para llenar la ventana...
    autoCenter: Phaser.Scale.CENTER_BOTH, // ...y queda centrado.
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },    // Sin gravedad: movimiento cenital (top-down).
      debug: false,         // Lo pondremos en true para ver colisiones.
    },
  },
  scene: [BootScene],       // Iremos añadiendo más escenas aquí.
};

const game = new Phaser.Game(config);