import { player, platform, bullet, dummy, enemy } from "./objects.js";
import { levels } from "./level.js";

export default class game extends Phaser.Scene {

    constructor(level) {
        super('game');
        this.level = level;
    }
    preload() {
        this.load.image('ball', '../assets/image/ball.png');
        this.load.image('background temp', '../assets/image/level 1/level 1 bg.png')
        this.load.image('player_left', '../assets/image/player_left.png');
        this.load.image('player_right', '../assets/image/player_right.png');
        this.load.image('playerarm1', '../assets/image/playerarm1.png');
        this.load.image('playerarm2', '../assets/image/playerarm2.png');
        this.load.image('playergun', '../assets/image/playergun.png');
        this.load.image('table1', '../assets/image/level 2/table 1.png');
        this.load.image('oldscientist', '../assets/image/oldscientist.png');
        this.load.image('corpse', '../assets/image/level 1/corpse.png');
        this.load.image('zombie', '../assets/image/enemy.png');
        this.load.audio('shoot', '../assets/audio/shot.mp3');
    }
    create() {
        this.worldWidth = 6137 / 2;
        this.worldHeight = 1347 / 2;
        this.worldContainer = this.add.container(0, 0);
        this.shoot_group = this.physics.add.group();
        this.enemy_group = this.physics.add.group();
        this.platform_group = this.physics.add.group();
        this.enemy_array = [];


        this.rect = this.add.image(0, 0, 'background temp').setOrigin(0, 0).setDepth(-100);


        this.worldContainer.add(this.rect);

        this.levels = new levels(this, 1);

        this.corpse = new dummy(this, 100, 600, 'corpse', 350, 136).setDepth(0);

        this.player = new player(this, 100, 100, 'player_left', 180, 280).setDepth(200);
        this.player.creative_mode = false;
        this.bullet_group = this.physics.add.group();

        this.player.bullet_group = this.bullet_group;

        this.cooldown_box = this.add.rectangle(1350, 100, 50, 150, 0x0000).setDepth(1000).setScrollFactor(0);
        this.cooldown = this.add.rectangle(1350, 244, 44, 144, 0xff2626).setDepth(1000).setScrollFactor(0);

        this.hp_box = this.add.rectangle(1300, 100, 50, 150, 0x0000).setDepth(1000).setScrollFactor(0);
        this.hp = this.add.rectangle(1300, 244, 44, 144, 0xff2626).setDepth(1000).setScrollFactor(0);

        
        this.worldSettings();
        this.cameraSettings();
        this.manageHits();
    }
    worldSettings() {
        this.physics.add.collider(this.player, this.platform_group);
        this.physics.add.collider(this.enemy_group, this.platform_group);

        this.delta = this.delta;
        this.physics.world.setBounds(0, 0, this.worldWidth, this.worldHeight);

        this.rect.setDisplaySize(this.worldWidth, this.worldHeight);
        this.fpsText = this.add.text(12, 12, 'FPS: 0', {
            fontSize: '18px',
            color: '#00ff00',
            backgroundColor: '#000000',
            padding: { x: 6, y: 4 }
        }).setScrollFactor(0);

        this.worldContainer.enableFilters();
        this.worldContainer.setScrollFactor(1, 1, true);

        const colorMatrix =
            this.worldContainer.filters.internal.addColorMatrix();

        colorMatrix.colorMatrix.brightness(0.7);
        colorMatrix.colorMatrix.hue(50, true);

        this.keys = this.input.keyboard.addKeys({
            w: Phaser.Input.Keyboard.KeyCodes.W,
            a: Phaser.Input.Keyboard.KeyCodes.A,
            s: Phaser.Input.Keyboard.KeyCodes.S,
            d: Phaser.Input.Keyboard.KeyCodes.D,
            space: Phaser.Input.Keyboard.KeyCodes.SPACE
        });
    }
    cameraSettings() {
        const mainCam = this.cameras.main;
        mainCam.startFollow(this.player, true, 0.7, 0.08);
        mainCam.setBounds(0, 0, this.worldWidth, this.worldHeight);
    }
    update(time, delta) {
        this.delta = delta;
        this.player.handleInput(this, this.keys, delta);
        this.player.handleTexture();
        this.player.move(delta);

        this.enemy_group.getChildren().forEach((enemy) => {
            if (typeof enemy?.sentientMove == 'function') {
                enemy.sentientMove(this.player,delta);
            }
        });
        this.cooldown.height = - (this.player.shoot_interval - this.player.shoot_delay)
            / this.player.shoot_interval * 144;
        this.hp.height = - (this.player.hp)
            / this.player.total_hp * 144;
        const view = this.cameras.main.worldView;
        const fps = Math.round(this.game.loop.actualFps);
        this.fpsText.setText(`FPS: ${fps}`);
    }
    manageHits() {
        this.physics.add.overlap(
            this.shoot_group,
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
        enemy.onHit(this, damage);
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