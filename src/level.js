import { player, platform, bullet, dummy, enemy } from "./objects.js";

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
            default:
                break;
        }
    }
    level1(scene) {
        this.worldWidth = 6137 / 2;
        this.worldHeight = 1347 / 2;
        const enemies = [
            // { x: 500, y: scene.worldHeight - 100, type: 'zombie1' },
            // { x: 600, y: scene.worldHeight - 100, type: 'zombie1' },
            { x: 1300, y: scene.worldHeight - 500, type: 'zombie1' }
        ];

        enemies.forEach(e => {
            this.setEnemy(scene, e.x, e.y, e.type);
        });

        const platforms = [
            { x: 1000, y: scene.worldHeight, type: 'table 1' }
        ];
        platforms.forEach(p=>{
            this.setPlatform(scene, p.x,p.y,p.type);
        });
    }

    setEnemy(scene, x, y, type) {
        scene.enemy_array = scene.enemy_array || [];
        switch (type) {
            case 'zombie1':
                const e = new enemy(scene, x, y, 'zombie', 156, 280, 100).setDepth(100);
                e.atk = 20;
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
}