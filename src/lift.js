import { STYLE, load_audio, load_images } from "./assets.js";
import { dummy, crank } from "./objects.js";
export default class lift extends Phaser.Scene {
    constructor(level, hp) {
        super('lift');
    }
    init(data) {
        this.level = data.level ?? 1;
        this.player_hp = data.player_hp ?? 100;
    }
    preload() {
        load_images(this);
        load_audio(this);
    }
    create() {
        const scene = this;
        scene.background = scene.add.image(0, 0, 'lift').setOrigin(0, 0).setDepth(-100);

        const { width, height } = this.scale;
        const cx = width / 2 - 250;
        this.worldContainer = this.add.container(0, 0);
        this.shoot_group = this.physics.add.group();
        this.crank = new crank(this, cx-290, 450, 'crank', 256, 256);

        this.hp_label = this.add.text(12, 150, 'HP:0', {
            ...STYLE, fontSize: '40px', color: '#000000', align: 'center', lineSpacing: 15
        }).setDepth(21);

        this.level_indicate = this.add.text(cx, 170, 'Level\n1', {
            ...STYLE, fontSize: '50px', color: '#000000', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);

        switch (this.level) {
            case 1:

                break;

            default:
                break;
        }
    }
    update(){
        this.hp_label.setText(`HP:${this.player_hp}`);
        this.level_indicate.setText(`Level\n${this.level}`);
    }
    addScientist(){
        
    }

}
