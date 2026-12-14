import { STYLE, makeButton, playBGM } from "./assets.js";

export default class win extends Phaser.Scene {
    constructor() {
        super('win');
    }
    init(data) {
        //console.log(data.player_hp);
        this.player_hp = data.player_hp ?? 1;
        this.num = data.num ?? 0;
        this.founder = data.founder ?? false;
    }
    
    preload() {
    this.load.image('victory', './assets/image/victory.png');
    }

    create() {
        const { width, height } = this.scale;
        const cx = width / 2;
        const bg = this.add.image(cx, height / 2, 'victory').setDepth(-1);
        bg.setScale(Math.max(width / bg.width, height / bg.height));

        this.hp_text = this.add.text(cx + 40, 50, `HP remaining : ${this.player_hp}`, {
            ...STYLE, fontSize: '20px', color: '#ffffff', align: 'center', lineSpacing: 15
        }).setOrigin(0).setDepth(21);

        this.num_text = this.add.text(cx + 40, 80, `Scientist rescued : ${this.num}/21`, {
            ...STYLE, fontSize: '20px', color: '#ffffff', align: 'center', lineSpacing: 15
        }).setOrigin(0).setDepth(21);
        this.founder = true;
        if (this.founder == true) {
            this.founder_text = this.add.text(cx + 40, 110, 'You saved the founder,\nand left 20 scientists to die', {
                ...STYLE, fontSize: '20px', color: '#ffffff', align: 'left', lineSpacing: 15
            }).setOrigin(0).setDepth(21);
        }else{
             this.founder_text = this.add.text(cx + 40, 110, 'You saved 20 scientists,\nand left the founder to die', {
                ...STYLE, fontSize: '20px', color: '#ffffff', align: 'left', lineSpacing: 15
            }).setOrigin(0).setDepth(21);
        }
        makeButton(this, cx, height * 0.8, 'BACK', () => {
            //this.sound.stopAll();
            this.scene.start('startmenu');
        }, { fontSize: '70px', color: '#b7b4a7' }).setDepth(21);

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