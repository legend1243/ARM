export function load_images(scene) {
    scene.load.image('ball', '../assets/image/ball.png');
    scene.load.image('background temp', '../assets/image/level 1/level 1 bg.png')
    scene.load.image('player_left', '../assets/image/player_left.png');
    scene.load.image('player_right', '../assets/image/player_right.png');
    scene.load.image('table1', '../assets/image/level 2/table 1.png');
    scene.load.image('oldscientist', '../assets/image/oldscientist.png');
    scene.load.image('corpse', '../assets/image/level 1/corpse.png');
    scene.load.image('zombie', '../assets/image/enemy.png');
    scene.load.audio('shoot', '../assets/audio/shot.mp3');
}

export function load_audio(scene) {
    scene.load.audio('elevator_music', '../assets/music/elevator music.mp3');
    scene.load.audio('reload', '../assets/audio/reload.mp3');
    scene.load.audio('shot', '../assets/audio/shot.mp3');
    scene.load.audio('jump', '../assets/audio/jump.mp3');
    scene.load.audio('zombie', '../assets/audio/zombie.mp3');
}

export function playSfx(scene, key, config = {}) {
    if (scene.currentSfx) {
        scene.currentSfx.stop();
        scene.currentSfx.destroy();
    }

    scene.currentSfx = scene.sound.add(key, config);
    scene.currentSfx.play();
}

export function playBGM(scene, key, config = {}) {

    scene.currentBGM = scene.sound.add(key, config);
    scene.currentBGM.play();
}

export function makeButton(scene, x, y, label, onClick, { fontSize = '20px', color = '#2c2c2c' } = {}) {
    const button = scene.add.text(x, y, label, { ...STYLE, fontSize, color })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

    button.on('pointerover', () => button.setStyle({ color: '#e67e22' }).setScale(1.10));
    button.on('pointerout', () => button.setStyle({ color }).setScale(1));
    button.on('pointerdown', () => {
        scene.sound.stopAll();
        onClick();
    });
    return button;
}


export const STYLE = { fontFamily: '"Press Start 2P"', color: '#2c2c2c' };