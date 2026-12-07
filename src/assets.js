export function makeButton(scene,x, y, label, onClick, { fontSize = '20px', color = '#2c2c2c' } = {}) {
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