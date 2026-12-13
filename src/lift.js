import { load_images } from "./assets.js";

export default class lift extends Phaser.Scene {
    constructor(level,hp) {
        super('lift');
        this.level = level;
        this.hp = hp;
    }

    preload(){
        load_images();
    }
    
}