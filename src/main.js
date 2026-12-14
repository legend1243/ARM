import startmenu from "./startmenu.js"
import game from "./game.js"
import lift from "./lift.js"
const config = {
    type: Phaser.WEBGL,
    width: 1400,
    height: 650,
    backgroundColor: '#FFFFFF',
    fps:{
        target: 60,
    },
    input: {
        mouse: {
            target: window,
        },
        windowEvents: false
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [
        startmenu,
        game,
        lift,
        // gameover,
        // leaderboard
    ]
};

document.fonts.load('16px "Press Start 2P"')
    .catch(console.error)
    .finally(() => {
        const game_instance = new Phaser.Game(config);
        game_instance.scene.start('game',{level:9,hp:100});
    });
