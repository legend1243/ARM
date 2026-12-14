import { STYLE, load_audio, load_images, playBGM } from "./assets.js";
export default class boot extends Phaser.Scene {
    constructor(level, hp) {
        super('boot');
    }
    preload() {
        const { width, height } = this.scale;
        const cx = width / 2;
        this.cameras.main.setBackgroundColor('#60717d');

        // this.titleText = this.add.text(cx, height * 0.3, 'Apocalypse \nRescue Mission', {
        //     ...STYLE, fontSize: '70px', color: '#000000', align: 'center', lineSpacing: 15
        // }).setOrigin(0.5).setDepth(21);

        this.subText = this.add.text(cx, height * 0.5, 'LOADING ...', {
            ...STYLE, fontSize: '50px', color: '#000000', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);
        load_images(this);
        load_audio(this);
    }
    create(){
        
        this.scene.start('startmenu');
    }
}
