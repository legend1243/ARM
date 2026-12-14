import { STYLE,makeButton,playBGM } from "./assets.js";

export default class startmenu extends Phaser.Scene {
    constructor() {
        super('startmenu');
    }
    
    create() {
        playBGM(this, 'elevator_music', {
                    loop: true,
                    volume: 0.4
                });
        const { width, height } = this.scale;
        const cx = width / 2;
        const bg = this.add.image(cx, height / 2, 'startmenu').setDepth(-1);
        bg.setScale(Math.max(width / bg.width, height / bg.height));

        this.titleText = this.add.text(cx, height * 0.25, 'Apocalypse \nRescue Mission', {
            ...STYLE, fontSize: '70px', color: '#e7b602', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);

        makeButton(this, cx, height * 0.75, 'START GAME', () => {
            this.scene.start('game', { level: 1 , player_hp:100});
        }, { fontSize: '40px', color: '#ffbf36' }).setDepth(21);

        this.tweens.add({
            targets: this.titleText,
            scaleX: 1.1,
            scaleY: 1.1,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
}