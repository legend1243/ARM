
export default class lift extends Phaser.Scene {
    constructor(level,hp) {
        super('game');
        this.level = level;
        this.hp = hp;
    }
}