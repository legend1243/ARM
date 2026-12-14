import { STYLE,makeButton,playBGM } from "./assets.js";

export default class gameover extends Phaser.Scene {
    constructor() {
        super('gameover');
    }
    init(data) {
        //console.log(data.player_hp);
        this.level = data.level ?? 1;
    }
    create() {
        const { width, height } = this.scale;
        const cx = width / 2;
        this.cameras.main.setBackgroundColor('#60717d');
        this.add.rectang
        this.titleText = this.add.text(cx, height * 0.3, 'Apocalypse \nRescue Mission', {
            ...STYLE, fontSize: '70px', color: '#881c1c', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);

        this.subText = this.add.text(300, height * 0.65, 'GAME OVER\nYOU LOSE', {
            ...STYLE, fontSize: '50px', color: '#000000', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);

        this.subText2 = this.add.text(cx+300, height * 0.70, `Level : ${this.level}`, {
            ...STYLE, fontSize: '30px', color: '#000000', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);
        makeButton(this, cx, height * 0.86, 'QUIT', () => {
            //this.sound.stopAll();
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
        //this.input.keyboard.once('keydown-ESC', () => this.resumeGame());
    }
}