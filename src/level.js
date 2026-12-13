import { player, platform, bullet, dummy, enemy,decoration } from "./objects.js";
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

        const enemies = [
            { x: 1500, y: scene.worldHeight - 100, type: 'zombie3' },
            { x: 1400, y: scene.worldHeight - 100, type: 'zombie3' },
            { x: 1300, y: scene.worldHeight - 100, type: 'zombie3' },
            { x: 1600, y: scene.worldHeight - 100, type: 'zombie3' },
            { x: 2400, y: scene.worldHeight - 100, type: 'zombie3' },
        ];

        enemies.forEach(e => {
            this.setEnemy(scene, e.x, e.y, e.type);
        });

        

        const platforms = [
            //d{ x: 1000, y: scene.worldHeight, type: 'table 1' }
        ];
        platforms.forEach(p=>{
            this.setPlatform(scene, p.x,p.y,p.type);
        });

        const dummies = [
            { x: 300, y: scene.worldHeight - 100, texture: 'corpse' , sx:100, sy:100},
        ];

        dummies.forEach(e => {
            this.setDummy(scene, e.x, e.y, e.texture,e.sx,e.sy);
        });

        const decorations = [
            { x: 100, y: scene.worldHeight - 100, texture: 'table1' },
        ];

        decorations.forEach(e => {
            this.setDecoration(scene, e.x, e.y, e.texture);
        });
        //bgm
        playBGM(scene,'elevator_music',{
            loop:true,
            volume: 0.4
        });
    }

    level2(scene) {
        scene.worldWidth = 6137 / 2;
        scene.worldHeight = 1347 / 2;

        scene.background = scene.add.image(0, 0, 'level 2 bg').setOrigin(0, 0).setDepth(-100);
        scene.worldContainer.add(scene.background);
        scene.background.setDisplaySize(scene.worldWidth, scene.worldHeight);

        const enemies = [
            { x: 1500, y: scene.worldHeight - 100, type: 'zombie3' },
            { x: 1400, y: scene.worldHeight - 100, type: 'zombie3' },
            { x: 1300, y: scene.worldHeight - 100, type: 'zombie3' },
            { x: 1600, y: scene.worldHeight - 100, type: 'zombie3' },
            { x: 2400, y: scene.worldHeight - 100, type: 'zombie3' },
        ];

        enemies.forEach(e => {
            this.setEnemy(scene, e.x, e.y, e.type);
        });

        const platforms = [
            //d{ x: 1000, y: scene.worldHeight, type: 'table 1' }
        ];
        platforms.forEach(p=>{
            this.setPlatform(scene, p.x,p.y,p.type);
        });

        //bgm
        playBGM(scene,'elevator_music',{
            loop:true,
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
    setPlatform(scene, x, y, type) {
        scene.platform_array = scene.platform_array || [];
        switch (type) {
            case 'table 1':
                const e = new platform(scene, x, y, 'table1', 400, 300).setDepth(100);
                scene.platform_array.push(e);
                break;

            default:
                break;
        }
    }
    setDecoration(scene,x,y,texture,sx,sy){
        scene.decoration_array = scene.decoration_array || [];
        const e = new decoration(scene, x, y, texture, sx,sy).setDepth(0);
        scene.decoration_array.push(e);
    }
    setDummy(scene,x,y,texture,sx,sy){
        scene.dummy_array = scene.dummy_array || [];
        const e = new dummy(scene, x, y, texture, sx,sy).setDepth(0);
        scene.dummy_array.push(e);
    }

    setLights(scene, x,y,sx,sy,hue = 0xc4cfff){
        scene.beam_array = scene.beam_array || [];
        const beam = scene.add.triangle(x, y, 0, 0, -sx/2, sy, sx/2, sy, hue)
            .setOrigin(0, 0)
            .setBlendMode(Phaser.BlendModes.ADD)
            .setAlpha(0.1)
            .setDepth(1000);
    }
}