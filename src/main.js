import startmenu from "./startmenu.js"
import game from "./game.js"
import lift from "./lift.js"
import pause from "./pause.js";
import boot from "./boot.js";
import gameover from "./gameover.js";
import win from "./win.js";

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
        //boot,
        win,
        //startmenu,
        //game,
        //gameover,
        //lift,
        //pause,
        
        // leaderboard
    ]
};

document.fonts.load('16px "Press Start 2P"')
    .catch(console.error)
    .finally(() => {
        const game_instance = new Phaser.Game(config);
    });
