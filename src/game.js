import { player } from "./objects.js";


export default class game extends Phaser.Scene {
    constructor() {
        super('game');
    }
    preload() {
        this.load.image('ball', '../assets/image/ball.png');
    }
    create() {
        this.p = new player(this, 100, 100, 'ball', 16,50);
        this.keys = this.input.keyboard.addKeys({
            w: Phaser.Input.Keyboard.KeyCodes.W,
            a: Phaser.Input.Keyboard.KeyCodes.A,
            s: Phaser.Input.Keyboard.KeyCodes.S,
            d: Phaser.Input.Keyboard.KeyCodes.D
        });
    }
    update(time, delta) {
        this.p.handleInput(this.keys);
        this.p.move(delta);
    }
}