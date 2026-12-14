import { STYLE, load_audio, load_images, playBGM } from "./assets.js";
import { dummy, crank, lever, puppet } from "./objects.js";
export default class lift extends Phaser.Scene {
    constructor(level, hp) {
        super('lift');
    }
    init(data) {
        this.level = data.level ?? 1;
        this.player_hp = data.player_hp ?? 100;
        this.total_hp = data.player_hp ?? 100;
        this.num = data.num ?? 0;
    }
    create() {
        playBGM(this, 'elevator_music', {
            loop: true,
            volume: 0.4
        });

        const scene = this;
        scene.fillB = this.add.rectangle(0, 0, 6137 / 2, 1347 / 2, 0x808080).setOrigin(0, 0).setDepth(-1000);
        scene.fillC = this.add.rectangle(20, 20, 6137 / 8, 1347 / 4, 0xffffff).setOrigin(0, 0).setDepth(-1000);
        scene.background = scene.add.image(0, 0, 'lift').setOrigin(0, 0).setDepth(-100);
        const { width, height } = this.scale;
        const cx = width / 2 - 250;
        this.worldContainer = this.add.container(0, 0);
        this.worldContainer.add(scene.fillB);
        this.worldContainer.add(scene.fillC);
        this.worldContainer.add(scene.background);
        this.light = this.setLights(cx, -400, 1000, 2000, 0xf5ce42);
        this.shoot_group = this.physics.add.group();
        this.crank = new crank(this, cx - 290, 450, 'crank', 256, 256, 'Crank to\nnext level');
        this.lever = new lever(this, cx, 450, 'base', 192, 128, 'Reset');
        this.hp_label = this.add.text(12, 150, 'HP:0', {
            ...STYLE, fontSize: '40px', color: '#000000', align: 'center', lineSpacing: 15
        }).setDepth(21);

        this.level_indicate = this.add.text(cx, 170, 'Level\n1', {
            ...STYLE, fontSize: '50px', color: '#000000', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);

        this.worldContainer.enableFilters();
        const colorMatrix =
            this.worldContainer.filters.internal.addColorMatrix();

        colorMatrix.colorMatrix.brightness(0.4);

        this.scientists = []
        this.founder = false;
        switch (this.level) {
            case 1:
                this.addScientist(950, 520, 'oldscientist', 150, 275, 20, 'Edward Chin', 'male2');
                this.addScientist(1150, 520, 'femalescientist', 150, 275, 20, 'Nina Lee', 'female2');
                break;
            case 2:
                this.addScientist(950, 520, 'femalescientist', 150, 275, 30, 'Maya Chen', 'female1');
                this.addScientist(1100, 520, 'malescientist', 150, 275, 30, 'Cave Johnson', 'male1');
                break;
            case 3:
                this.addScientist(950, 520, 'malescientist', 150, 275, 40, 'Elias Ward', 'male3');
                this.addScientist(1150, 520, 'oldscientist', 150, 275, 30, 'Marcus Hale', 'male2');
                break;
            case 4:
                this.addScientist(950, 520, 'oldscientist', 150, 275, 60, 'Theo Park', 'male2');
                break;
            case 5:
                this.addScientist(950, 520, 'malescientist', 150, 275, 40, 'Julian Cross', 'male1');
                this.addScientist(1150, 520, 'femalescientist', 150, 275, 30, 'Amara Brooks', 'female4');
                break;
            case 6:
                this.addScientist(950, 520, 'femalescientist', 150, 275, 40, 'Zara Pratel', 'female3');
                this.addScientist(1150, 520, 'malescientist', 150, 275, 30, 'Caleb Rhodes', 'male2');
                this.addScientist(1350, 520, 'malescientist', 150, 275, 40, 'Felix Grant', 'male3');
                break;
            case 7:
                this.addScientist(950, 520, 'oldscientist', 150, 275, 40, 'Owen Mercer', 'male1');
                this.addScientist(1150, 520, 'malescientist', 150, 275, 30, 'Andrea Silva', 'male2');
                break;
            case 8:
                this.addScientist(950, 520, 'femalescientist', 150, 275, 50, 'Tessa Morgan', 'female1');
                this.addScientist(1150, 520, 'femalescientist', 150, 275, 50, 'Hannah Stone', 'female3');
                this.addScientist(1350, 520, 'oldscientist', 150, 275, 40, 'Daniel Price', 'male3');
                break;
            case 9:
                this.addScientist(950, 520, 'malescientist', 150, 275, 50, 'Idris Cole', 'male2');
                this.addScientist(1150, 520, 'femalescientist', 150, 275, 35, 'Grace Tan', 'female2');
                break;
            case 10:
                this.addScientist(950, 520, 'malescientist', 150, 275, 100, '20 scientists', 'male1');
                this.addScientist(1150, 520, 'founder', 150, 275, 100, 'Victor Reeds, founder', 'male2');
                break;
            default:
                break;
        }
        playBGM(scene, 'elevator_music', { loop: true, volume: 0.2 });
        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.currentBGM?.stop();
            this.currentBGM?.destroy();
        });
    }
    update() {
        this.hp_label.setText(`HP:${this.player_hp}`);
        this.level_indicate.setText(`Level\n${this.level}`);
        // this.scientists.forEach(e=>{
        //     if(e.selected){

        //     }
        // });
        if (this.crank.selected) {
            this.scene.start('game', {
                level: this.level + 1,
                player_hp: this.player_hp,
                num: this.num,
                founder: this.founder
            });
        }

        this.scientists.forEach(e => {
            this.setSelected(e, false);
            if(e.name == 'Victor Reeds, founder' && e.selected == true){
                this.founder = true;
            }
        });
        if (this.lever.selected) {
            this.scientists.forEach(e => {
                if (e.selected) {
                    e.setVisible(true);
                    e.label.setVisible(true);
                }
            });
            this.lever.selected = false;
            this.player_hp = this.total_hp;
        }
    }
    setSelected(s, value) {
        if (s.selected === value) return;
        s.selected = value;
        this.num += value ? 0 : 1;
    }
    addScientist(x, y, texture, sx, sy, value, name, audio) {
        const scientist = new puppet(this, x, y, texture, sx, sy, value, name, audio);
        this.scientists.push(scientist);
    }
    setLights(x, y, sx, sy, hue = 0xc4cfff) {
        this.beam_array = this.beam_array || [];
        const beam = this.add.triangle(x, y, 0, 0, -sx / 2, sy, sx / 2, sy, hue)
            .setOrigin(0, 0)
            .setBlendMode(Phaser.BlendModes.ADD)
            .setAlpha(0.15)
            .setDepth(1000);
        const flicker = () => {
            // Random chance to start another burst
            this.time.delayedCall(Phaser.Math.Between(300, 1000), () => {

                // Random number of flashes in this burst
                const flashes = Phaser.Math.Between(2, 10);

                let count = 0;

                const flash = () => {
                    if (count++ >= flashes) {
                        flicker();
                        return;
                    }

                    this.tweens.add({
                        targets: beam,
                        alpha: Phaser.Math.FloatBetween(0.02, 0.4),
                        duration: Phaser.Math.Between(20, 70),
                        yoyo: true,
                        onComplete: flash
                    });
                };

                flash();
            });
        };

        flicker();
        this.beam_array.push(beam);
    }
}
