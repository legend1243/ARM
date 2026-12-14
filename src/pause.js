import { STYLE,makeButton } from "./assets.js";

export default class pause extends Phaser.Scene {
    constructor() {
        super('pause');
    }
    create() {
        const { width, height } = this.scale;
        const cx = width / 2;
        //this.cameras.main.setBackgroundColor('#60717d');

        // this.titleText = this.add.text(cx, height * 0.3, 'Apocalypse \nRescue Mission', {
        //     ...STYLE, fontSize: '70px', color: '#000000', align: 'center', lineSpacing: 15
        // }).setOrigin(0.5).setDepth(21);

        this.subText = this.add.text(cx, height * 0.3, 'PAUSED', {
            ...STYLE, fontSize: '70px', color: '#000000', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);

        makeButton(this, cx, height * 0.75, 'RESUME GAME', () => {
            this.resumeGame();
        }, { fontSize: '40px', color: '#ffffff' }).setDepth(21);

        makeButton(this, cx, height * 0.86, 'QUIT', () => {
            this.sound.stopAll();
            this.scene.stop('game');
            this.scene.start('startmenu');
        }, { fontSize: '40px', color: '#ffffff' }).setDepth(21);
        this.tweens.add({
            targets: this.titleText,
            scaleX: 1.1,
            scaleY: 1.1,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        this.input.keyboard.once('keydown-ESC', () => this.resumeGame());
    }
    resumeGame() {
        this.sound.currentBGM.setVolume(0.4);
        this.scene.stop();
        this.scene.resume('game');
    }
}