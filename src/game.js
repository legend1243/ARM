import { player, platform, bullet, dummy, enemy } from "./objects.js";
import { levels } from "./level.js";
import { STYLE, load_images, load_audio, playBGM, playSfx } from "./assets.js";

export default class game extends Phaser.Scene {
    constructor() {
        super({ key: 'game' });
    }
    init(data) {
        //console.log(data.player_hp);
        this.level = data.level ?? 1;
        this.player_hp = data.player_hp ?? 100;
        this.num = data.num??0;
        this.founder = data.founder??false;
    }
    create() {
        if(this.level == 12){
            this.scene.start('win',{
                player_hp: this.player_hp,
                num: this.num,
                founder: this.founder
            });
        }
        this.worldWidth = 6137 / 2;
        this.worldHeight = 1347 / 2;

        this.worldContainer = this.add.container(0, 0);
        this.shoot_group = this.physics.add.group();
        this.enemy_group = this.physics.add.group();
        this.platform_group = this.physics.add.group();
        this.enemy_array = [];
        this.triggers = [];


        //this.level = 9;
        this.levels = new levels(this, this.level);

        this.player = new player(this, 100, 100, 'player_left', 180, 280, this.player_hp).setDepth(200);
        this.player.hp = this.player_hp;
        //console.log(this.player_hp);
        this.player.creative_mode = false;
        this.bullet_group = this.physics.add.group();

        this.player.bullet_group = this.bullet_group;

        this.playerUI();

        this.worldSettings();
        this.cameraSettings();
        this.manageHits();
    }
    playerUI() {
        this.cooldown_box = this.add.rectangle(100, 100, 150, 30, 0x0000).setDepth(1000).setScrollFactor(0);
        this.cooldown = this.add.rectangle(244, 100, 144, 24, 0xff2626).setDepth(1000).setScrollFactor(0);

        //this.hp_box = this.add.rectangle(1300, 100, 50, 150, 0x0000).setDepth(1000).setScrollFactor(0);
        //this.hp = this.add.rectangle(1300, 244, 44, 144, 0xff2626).setDepth(1000).setScrollFactor(0);

        this.hp_label = this.add.text(12, 150, 'HP:0', {
            ...STYLE, fontSize: '40px', color: '#ffffff', align: 'center', lineSpacing: 15
        }).setDepth(1000).setScrollFactor(0);

        this.fpsText = this.add.text(30, 12, 'FPS: 0', {
            fontSize: '18px',
            color: '#ffffff',
            backgroundColor: '#000000',
            padding: { x: 6, y: 4 }
        }).setScrollFactor(0);

    }
    worldSettings() {



        this.physics.add.collider(this.player, this.platform_group);
        this.physics.add.collider(this.enemy_group, this.platform_group);

        this.delta = this.delta;
        this.physics.world.setBounds(0, 0, this.worldWidth, this.worldHeight);

        this.worldContainer.enableFilters();
        this.worldContainer.setScrollFactor(1, 1, true);

        const colorMatrix =
            this.worldContainer.filters.internal.addColorMatrix();

        colorMatrix.colorMatrix.brightness(0.4);
        //colorMatrix.colorMatrix.hue(50, true);

        this.keys = this.input.keyboard.addKeys({
            w: Phaser.Input.Keyboard.KeyCodes.W,
            a: Phaser.Input.Keyboard.KeyCodes.A,
            s: Phaser.Input.Keyboard.KeyCodes.S,
            d: Phaser.Input.Keyboard.KeyCodes.D,
            space: Phaser.Input.Keyboard.KeyCodes.SPACE
        });

        this.input.keyboard.on('keydown-ESC', () => {
            this.sound.currentBGM.setVolume(0.1);
            this.scene.launch('pause');
        });
    }
    cameraSettings() {
        const mainCam = this.cameras.main;
        mainCam.startFollow(this.player, true, 0.7, 0.08);
        mainCam.setBounds(0, 0, this.worldWidth, this.worldHeight);
    }

    addTrigger(x, onFire) {
        this.triggers.push({ x, onFire, fired: false });
    }
    update(time, delta) {
        this.delta = delta;
        this.player.handleInput(this, this.keys, delta);
        this.player.handleTexture();
        this.player.move(delta);
        //console.log(this.enemy_group.getLength());
        this.enemy_group.getChildren().forEach((enemy) => {
            if (typeof enemy?.sentientMove == 'function') {
                enemy.sentientMove(this.player, delta);
                if (Math.floor(Math.random() * 800) == 6) {
                    playSfx(this, 'zombie', { volume: 0.4 });
                }
            }
        });
        const px = this.player.body.center.x;
        for (const t of this.triggers) {
            if (!t.fired && px > t.x) {
                t.fired = true;
                t.onFire(this.scene);
            }
        }

        this.bullet_group.getChildren().forEach((bullet) => {
            bullet.checkOoB(this);
        });

        this.cooldown.width = - (this.player.shoot_interval - this.player.shoot_delay)
            / this.player.shoot_interval * 144;

        this.hp_label.setText(`HP:${this.player.hp}`);
        // this.hp.height = - (this.player.hp)
        //     / this.player.total_hp * 144;

        const view = this.cameras.main.worldView;
        const fps = Math.round(this.game.loop.actualFps);
        this.fpsText.setText(`FPS: ${fps}`);
    }
    manageHits() {
        this.physics.add.overlap(
            this.player,
            this.portal,
            () => {
                this.portal.handleOUT(this, this.delta)
            },
        );
        this.physics.add.overlap(
            this.shoot_group,
            this.bullet_group,
            this.handleBulletHitEnemy,
            null, this
        );
        this.physics.add.overlap(
            this.platform_group,
            this.bullet_group,
            this.handleBulletHitEnemy,
            null, this
        );
        this.physics.add.overlap(
            this.enemy_group,
            this.player,
            this.handlePlayerHit,
            null, this
        );
    }
    handleBulletHitEnemy(a, b) {
        const bullet = this.bullet_group.contains(a) ? a : b;
        const enemy = this.bullet_group.contains(a) ? b : a;
        if (!bullet.active || !enemy.active) return;
        if (typeof bullet?.onHit !== 'function') return;
        const damage = bullet.onHit();
        if (typeof enemy?.onHit !== 'function') return;
        const heal = enemy.onHit(this, damage);
        this.player.hp += heal ? heal : 0;
    }
    handlePlayerHit(a, b) {
        const enemy = this.enemy_group.contains(a) ? a : b;
        const player = this.enemy_group.contains(a) ? b : a;
        if (!enemy.active || !player.active) return;
        const damage = enemy.attack(this.delta);

        player.onHit(this, damage);
    }

    shakeWorld(duration, intensity) {
        const cam = this.cameras.main;
        this.worldContainer.setRenderFilters(false);
        cam.once('camerashakecomplete', () => {
            this.worldContainer.setRenderFilters(true);
        });
        cam.shake(duration, intensity);
    }
}