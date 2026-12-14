import { player, platform, bullet, dummy, enemy, decoration } from "./objects.js";
import { playBGM } from "./assets.js";
export class levels {
    constructor(scene, level_id) {
        this.level_id = level_id;
        switch (this.level_id) {
            case 1:
                this.level1(scene);
                break;
            case 2:
                this.level2(scene);
                break;
            case 3:
                this.level3(scene);
                break;
            case 4:
                this.level4(scene);
                break;
            case 5:
                this.level5(scene);
                break;
            case 6:
                this.level6(scene);
                break;
            case 7:
                this.level7(scene);
                break;
            case 8:
                this.level8(scene);
                break;
            case 9:
                this.level9(scene);
                break;
            case 10:
                this.level10(scene);
                break;
            case 11:
                this.level11(scene);
                break;
            default:
                break;
        }
    }
    level1(scene) {
        scene.worldWidth = 6137 / 2;
        scene.worldHeight = 1347 / 2;

        scene.background = scene.add.image(0, 0, 'background temp').setOrigin(0, 0).setDepth(-100);
        scene.worldContainer.add(scene.background);
        scene.background.setDisplaySize(scene.worldWidth, scene.worldHeight);

        const platforms = [
            { x: 1300, y: scene.worldHeight - 110, texture: 'reception table', sx: 800, sy: 170 }
        ];
        platforms.forEach(p => {
            this.setPlatform(scene, p.x, p.y, p.texture, p.sx, p.sy);
        });

        const dummies = [
            { x: 1800, y: scene.worldHeight - 100, texture: 'corpse', sx: 280, sy: 135 },
        ];

        dummies.forEach(e => {
            this.setDummy(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const decorations = [
            { x: 550, y: scene.worldHeight - 328, texture: 'door1', sx: 250, sy: 400 },
            { x: 550, y: scene.worldHeight - 570, texture: 'restroom', sx: 250, sy: 64 },
            { x: 1300, y: scene.worldHeight - 420, texture: 'logo', sx: 850, sy: 250 },
            { x: 600, y: scene.worldHeight - 75, texture: 'blood', sx: 220, sy: 75 },
        ];

        decorations.forEach(e => {
            this.setDecoration(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const enemies = [
            { x: 1600, y: scene.worldHeight - 100, type: 'zombie2' },
            { x: 1800, y: scene.worldHeight - 100, type: 'zombie1' },
            { x: 1300, y: scene.worldHeight - 100, type: 'zombie1' },
            { x: 1900, y: scene.worldHeight - 100, type: 'zombie2' },
        ];

        enemies.forEach(e => {
            this.setEnemy(scene, e.x, e.y, e.type);
        });

        const beams = [
            { x: 138, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1083, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1558, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 2272, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
        ];

        beams.forEach(b => {
            this.setLights(scene, b.x, b.y, b.sx, b.sy, b.hue);
        });

        //bgm
        playBGM(scene, 'game_main', {
            loop: true,
            volume: 0.4
        });
    }

    level2(scene) {
        scene.worldWidth = 6137 / 2;
        scene.worldHeight = 1347 / 2;

        scene.background = scene.add.image(0, 0, 'level 2 bg').setOrigin(0, 0).setDepth(-100);
        scene.worldContainer.add(scene.background);
        scene.background.setDisplaySize(scene.worldWidth, scene.worldHeight);

        const platforms = [
            { x: 1200, y: scene.worldHeight - 110, texture: 'big table', sx: 700, sy: 195 },
            { x: 1900, y: scene.worldHeight - 95, texture: 'table1', sx: 330, sy: 195 },
            { x: 2400, y: scene.worldHeight - 95, texture: 'table2', sx: 330, sy: 195 },
        ];
        platforms.forEach(p => {
            this.setPlatform(scene, p.x, p.y, p.texture, p.sx, p.sy);
        });

        const dummies = [
            //{ x: 1800, y: scene.worldHeight - 100, texture: 'corpse', sx: 280, sy: 135 },
        ];

        dummies.forEach(e => {
            this.setDummy(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const decorations = [
            { x: 700, y: scene.worldHeight - 328, texture: 'door2', sx: 250, sy: 400 },
            { x: 700, y: scene.worldHeight - 570, texture: 'restricted access2', sx: 250, sy: 64 },
            { x: 180, y: scene.worldHeight - 190, texture: 'printer', sx: 260, sy: 300 },
            { x: 380, y: scene.worldHeight - 202, texture: 'plant1', sx: 130, sy: 270 },
            { x: 780, y: scene.worldHeight - 45, texture: 'spill', sx: 190, sy: 65 },
        ];

        decorations.forEach(e => {
            this.setDecoration(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const enemies = [
            { x: 1600, y: scene.worldHeight - 100, type: 'zombie2' },
            { x: 1800, y: scene.worldHeight - 100, type: 'zombie1' },
            { x: 1300, y: scene.worldHeight - 100, type: 'zombie1' },
            { x: 1900, y: scene.worldHeight - 100, type: 'zombie2' },
            { x: 2400, y: scene.worldHeight - 100, type: 'zombie2' },
        ];

        enemies.forEach(e => {
            this.setEnemy(scene, e.x, e.y, e.type);
        });

        const beams = [
            { x: 138, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1083, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1558, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 2272, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
        ];

        beams.forEach(b => {
            this.setLights(scene, b.x, b.y, b.sx, b.sy, b.hue);
        });

        //bgm
        playBGM(scene, 'game_main', {
            loop: true,
            volume: 0.4
        });
    }

    level3(scene) {
        scene.worldWidth = 6137 / 2;
        scene.worldHeight = 1347 / 2;

        scene.background = scene.add.image(0, 0, 'level 3 bg').setOrigin(0, 0).setDepth(-100);
        scene.worldContainer.add(scene.background);
        scene.background.setDisplaySize(scene.worldWidth, scene.worldHeight);

        const platforms = [
            { x: 1700, y: scene.worldHeight - 110, texture: 'cafeteria table', sx: 1600, sy: 190 },
            { x: 2650, y: scene.worldHeight - 95, texture: 'chairs', sx: 200, sy: 155 },
        ];
        platforms.forEach(p => {
            this.setPlatform(scene, p.x, p.y, p.texture, p.sx, p.sy);
        });

        const dummies = [
            //{ x: 1800, y: scene.worldHeight - 100, texture: 'corpse', sx: 280, sy: 135 },
        ];

        dummies.forEach(e => {
            this.setDummy(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const decorations = [
            { x: 500, y: scene.worldHeight - 328, texture: 'door3', sx: 250, sy: 400 },
            { x: 500, y: scene.worldHeight - 570, texture: 'kitchen', sx: 250, sy: 64 },
            { x: 680, y: scene.worldHeight - 320, texture: 'door lock3', sx: 45, sy: 50 },
        ];

        decorations.forEach(e => {
            this.setDecoration(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const enemies = [
            { x: 1600, y: scene.worldHeight - 400, type: 'zombie2' },
            { x: 760, y: scene.worldHeight - 100, type: 'zombie1' },
            { x: 790, y: scene.worldHeight - 100, type: 'zombie1' },
            { x: 1300, y: scene.worldHeight - 400, type: 'zombie1' },
            { x: 2640, y: scene.worldHeight - 350, type: 'zombie2' },
            { x: 2700, y: scene.worldHeight - 350, type: 'zombie3' },
        ];



        enemies.forEach(e => {
            this.setEnemy(scene, e.x, e.y, e.type);
        });

        const beams = [
            { x: 138, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1083, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1558, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 2272, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
        ];

        beams.forEach(b => {
            this.setLights(scene, b.x, b.y, b.sx, b.sy, b.hue);
        });

        //bgm
        playBGM(scene, 'game_main', {
            loop: true,
            volume: 0.4
        });
    }

    level4(scene) {
        scene.worldWidth = 6137 / 2;
        scene.worldHeight = 1347 / 2;

        scene.background = scene.add.image(0, 0, 'level 4 bg').setOrigin(0, 0).setDepth(-100);
        scene.worldContainer.add(scene.background);
        scene.background.setDisplaySize(scene.worldWidth, scene.worldHeight);

        const platforms = [
            { x: 600, y: scene.worldHeight - 100, texture: 'table4', sx: 610, sy: 170 },
            { x: 1300, y: scene.worldHeight - 100, texture: 'table4', sx: 610, sy: 170 },
            { x: 2000, y: scene.worldHeight - 100, texture: 'table4', sx: 610, sy: 170 },
        ];
        platforms.forEach(p => {
            this.setPlatform(scene, p.x, p.y, p.texture, p.sx, p.sy);
        });

        const dummies = [
            //{ x: 1800, y: scene.worldHeight - 100, texture: 'corpse', sx: 280, sy: 135 },
        ];

        dummies.forEach(e => {
            this.setDummy(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const decorations = [
            { x: 2520, y: scene.worldHeight - 328, texture: 'door4', sx: 250, sy: 400 },
            { x: 2520, y: scene.worldHeight - 570, texture: 'restricted access4', sx: 250, sy: 64 },
            { x: 2700, y: scene.worldHeight - 320, texture: 'door lock4', sx: 45, sy: 50 },
            { x: 640, y: scene.worldHeight - 340, texture: 'blackboard', sx: 450, sy: 240 },
            { x: 780, y: scene.worldHeight - 140, texture: 'book', sx: 65, sy: 28 },
        ];

        decorations.forEach(e => {
            this.setDecoration(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const enemies = [
            { x: 1600, y: scene.worldHeight - 400, type: 'zombie3' },
            { x: 900, y: scene.worldHeight - 400, type: 'zombie1' },
            { x: 820, y: scene.worldHeight - 400, type: 'zombie2' },
            { x: 1300, y: scene.worldHeight - 400, type: 'zombie1' },
            { x: 2640, y: scene.worldHeight - 350, type: 'zombie2' },
            { x: 2700, y: scene.worldHeight - 350, type: 'zombie3' },
        ];



        enemies.forEach(e => {
            this.setEnemy(scene, e.x, e.y, e.type);
        });

        const beams = [
            { x: 376, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1083, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1558, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 2272, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
        ];

        beams.forEach(b => {
            this.setLights(scene, b.x, b.y, b.sx, b.sy, b.hue);
        });

        //bgm
        playBGM(scene, 'game_main', {
            loop: true,
            volume: 0.4
        });
    }

    level5(scene) {
        scene.worldWidth = 6137 / 2;
        scene.worldHeight = 1347 / 2;

        scene.background = scene.add.image(0, 0, 'level 5 bg').setOrigin(0, 0).setDepth(-100);
        scene.worldContainer.add(scene.background);
        scene.background.setDisplaySize(scene.worldWidth, scene.worldHeight);

        const platforms = [
            { x: 1000, y: scene.worldHeight - 110, texture: 'table5', sx: 610, sy: 170 },
            { x: 2360, y: scene.worldHeight - 110, texture: 'table5', sx: 610, sy: 170 },
        ];
        platforms.forEach(p => {
            this.setPlatform(scene, p.x, p.y, p.texture, p.sx, p.sy);
        });

        const dummies = [
            //{ x: 1800, y: scene.worldHeight - 100, texture: 'corpse', sx: 280, sy: 135 },
        ];

        dummies.forEach(e => {
            this.setDummy(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const decorations = [
            { x: 1600, y: scene.worldHeight - 328, texture: 'door5', sx: 250, sy: 400 },
            { x: 1600, y: scene.worldHeight - 570, texture: 'restricted access5', sx: 250, sy: 64 },
            { x: 1800, y: scene.worldHeight - 320, texture: 'door lock5', sx: 45, sy: 50 },
            { x: 450, y: scene.worldHeight - 360, texture: 'window', sx: 550, sy: 280 },
            { x: 400, y: scene.worldHeight - 70, texture: 'blood', sx: 220, sy: 75 },
            { x: 1600, y: scene.worldHeight - 70, texture: 'blood', sx: 220, sy: 75 },
        ];

        decorations.forEach(e => {
            this.setDecoration(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const enemies = [
            { x: 1800, y: scene.worldHeight - 400, type: 'zombie3' },
            { x: 900, y: scene.worldHeight - 400, type: 'zombie1' },
            { x: 820, y: scene.worldHeight - 400, type: 'zombie2' },
            { x: 1300, y: scene.worldHeight - 400, type: 'zombie2' },
            { x: 2640, y: scene.worldHeight - 350, type: 'zombie2' },
            { x: 2600, y: scene.worldHeight - 350, type: 'zombie3' },
        ];



        enemies.forEach(e => {
            this.setEnemy(scene, e.x, e.y, e.type);
        });

        const beams = [
            { x: 376, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1083, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1558, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 2272, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
        ];

        beams.forEach(b => {
            this.setLights(scene, b.x, b.y, b.sx, b.sy, b.hue);
        });

        //bgm
        playBGM(scene, 'game_main', {
            loop: true,
            volume: 0.4
        });
    }

    level6(scene) {
        scene.worldWidth = 6137 / 2;
        scene.worldHeight = 1347 / 2;

        scene.background = scene.add.image(0, 0, 'level 5 bg').setOrigin(0, 0).setDepth(-100);
        scene.worldContainer.add(scene.background);
        scene.background.setDisplaySize(scene.worldWidth, scene.worldHeight);

        const platforms = [
            //{ x: 1000, y: scene.worldHeight - 110, texture: 'table5', sx: 610, sy: 170},
        ];
        platforms.forEach(p => {
            this.setPlatform(scene, p.x, p.y, p.texture, p.sx, p.sy);
        });

        const dummies = [
            { x: 1500, y: scene.worldHeight - 100, texture: 'corpse', sx: 280, sy: 135 },
        ];

        dummies.forEach(e => {
            this.setDummy(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const decorations = [
            { x: 1500, y: scene.worldHeight - 328, texture: 'door6', sx: 250, sy: 400 },
            { x: 1500, y: scene.worldHeight - 570, texture: 'electrical staff only', sx: 250, sy: 64 },
            { x: 1700, y: scene.worldHeight - 320, texture: 'door lock6', sx: 45, sy: 50 },
            { x: 290, y: scene.worldHeight - 300, texture: 'electrical box', sx: 160, sy: 190 },
            { x: 450, y: scene.worldHeight - 300, texture: 'power indicator', sx: 100, sy: 190 },
            { x: 1600, y: scene.worldHeight - 70, texture: 'blood', sx: 220, sy: 75 },
        ];

        decorations.forEach(e => {
            this.setDecoration(scene, e.x, e.y, e.texture, e.sx, e.sy);
        });

        const enemies = [
            { x: 1800, y: scene.worldHeight - 400, type: 'zombie3' },
            { x: 900, y: scene.worldHeight - 400, type: 'zombie1' },
            { x: 820, y: scene.worldHeight - 400, type: 'zombie2' },
            { x: 1300, y: scene.worldHeight - 400, type: 'zombie2' },
            { x: 2640, y: scene.worldHeight - 350, type: 'zombie2' },
            { x: 2600, y: scene.worldHeight - 350, type: 'zombie3' },
        ];



        enemies.forEach(e => {
            this.setEnemy(scene, e.x, e.y, e.type);
        });

        const beams = [
            { x: 376, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1083, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 1558, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
            { x: 2272, y: -180, sx: 350, sy: 850, hue: 0xc4cfff },
        ];

        beams.forEach(b => {
            this.setLights(scene, b.x, b.y, b.sx, b.sy, b.hue);
        });

        //bgm
        playBGM(scene, 'game_main', {
            loop: true,
            volume: 0.4
        });
    }

    setEnemy(scene, x, y, type) {
        scene.enemy_array = scene.enemy_array || [];
        let e;
        switch (type) {
            case 'zombie1':
                e = new enemy(scene, x, y, 'zombie', 156, 280, 100).setDepth(100);
                e.atk = 20;
                e.sentient_level = 0;
                scene.enemy_array.push(e);
                break;
            case 'zombie2':
                e = new enemy(scene, x, y, 'zombie', 156, 280, 150).setDepth(100);
                e.atk = 30;
                e.sentient_level = 1;
                scene.enemy_array.push(e);
                break;
            case 'zombie3':
                e = new enemy(scene, x, y, 'zombie', 156, 280, 250).setDepth(100);
                e.atk = 60;
                e.sentient_level = 2;
                scene.enemy_array.push(e);
                break;
            default:
                break;
        }
    }
    setPlatform(scene, x, y, texture, sx, sy) {
        scene.platform_array = scene.platform_array || [];
        const e = new platform(scene, x, y, texture, sx, sy).setDepth(-1);
        scene.platform_array.push(e);
    }
    setDecoration(scene, x, y, texture, sx, sy) {
        scene.decoration_array = scene.decoration_array || [];
        const e = new decoration(scene, x, y, texture, sx, sy).setDepth(-1);
        scene.decoration_array.push(e);
    }
    setDummy(scene, x, y, texture, sx, sy) {
        scene.dummy_array = scene.dummy_array || [];
        const e = new dummy(scene, x, y, texture, sx, sy).setDepth(-1);
        scene.dummy_array.push(e);
    }

    setLights(scene, x, y, sx, sy, hue = 0xc4cfff) {
        scene.beam_array = scene.beam_array || [];
        const beam = scene.add.triangle(x, y, 0, 0, -sx / 2, sy, sx / 2, sy, hue)
            .setOrigin(0, 0)
            .setBlendMode(Phaser.BlendModes.ADD)
            .setAlpha(0.15)
            .setDepth(1000);
        const flicker = () => {
            // Random chance to start another burst
            scene.time.delayedCall(Phaser.Math.Between(300, 1000), () => {

                // Random number of flashes in this burst
                const flashes = Phaser.Math.Between(2, 10);

                let count = 0;

                const flash = () => {
                    if (count++ >= flashes) {
                        flicker();
                        return;
                    }

                    scene.tweens.add({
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
        scene.beam_array.push(beam);
    }
}