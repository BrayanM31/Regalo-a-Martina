export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene'); // Nombre único de la escena.
  }

  preload() {} // Luego cargaremos imágenes, sonidos y mapas aquí.

  create() {
    const { width, height } = this.scale;

    // Título provisional, en luz cálida y tenue: la casa aún "duerme".
    this.add
      .text(width / 2, height / 2 - 12, 'La casa que te espera', {
        fontFamily: 'monospace', fontSize: '16px', color: '#e8d8b0',
      })
      .setOrigin(0.5);

    // Confirmación de que la Fase 0 funciona.
    this.add
      .text(width / 2, height / 2 + 14, 'Fase 0 lista — todo funciona', {
        fontFamily: 'monospace', fontSize: '8px', color: '#6b6480',
      })
      .setOrigin(0.5);
  }

  update() {} // Correrá ~60 veces por segundo. Aún no lo necesitamos.
}