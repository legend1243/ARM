import startmenu from "./startmenu.js"
import game from "./game.js"
const config = {
    type: Phaser.AUTO,
    width: 1400,
    height: 650,
    backgroundColor: '#FFFFFF',
    input: {
        mouse: {
            target: window,
        },
        windowEvents: false
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 400 },
            debug: false
        }
    },
    scene: [
        //startmenu,
        game,
        // gameover,
        // leaderboard
    ]
};

document.fonts.load('16px "Press Start 2P"').then(() => {
    const game_instance = new Phaser.Game(config);
    //game_instance.scene.start('startmenu');
});
