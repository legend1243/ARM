import { player, platform } from "./objects.js";


export default class game extends Phaser.Scene {
    constructor() {
        super('game');
    }
    preload() {
        this.load.image('ball', '../assets/image/player.png');
        this.load.image('background temp', '../assets/image/image.png')
    }
    create() {
        this.p = new player(this, 100, 100, 'ball', 140, 200).setDepth(100);
        this.platform = new platform(this, 500, 1200, 'ball', 200, 50).setDepth(100);
        
        this.p.handleCollision(this.platform);
        
        const rect = this.add.image(0, 0, 'background temp');
        rect.setDisplaySize(2800 * 4, 1300 * 2);

        this.keys = this.input.keyboard.addKeys({
            w: Phaser.Input.Keyboard.KeyCodes.W,
            a: Phaser.Input.Keyboard.KeyCodes.A,
            s: Phaser.Input.Keyboard.KeyCodes.S,
            d: Phaser.Input.Keyboard.KeyCodes.D
        });
        this.cameras.main.startFollow(this.p, false, 0.5, 0.08);
        //this.cameras.main.startFollow(this.p, true, 0.08, 0.08);
        this.cameras.main.setBounds(0, 0, 5400, 1200);

        const fx = this.cameras.main.postFX.addColorMatrix();
        fx.brightness(0.7);
        fx.hue(50,true);
        //this.cameras.main.setFollowOffset(0, 300);
        this.p.creative_mode = false;
        this.physics.world.setBounds(0, 0, 5400, 1200);
    }
    update(time, delta) {
        this.p.handleInput(this.keys);
        this.p.move(delta);

        const view = this.cameras.main.worldView;

        console.log(view.left);   // X coordinate of the left edge
        console.log(view.right);  // X coordinate of the right edge
        console.log(view.top);    // Y coordinate of the top edge
        console.log(view.bottom); // Y coordinate of the bottom edge
    }
}