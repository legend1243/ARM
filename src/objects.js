class object extends Phaser.Physics.Arcade.Image {
    constructor(scene, x, y, texture, sizeX = 16, sizeY = 16, displayFactor = 1) {
        super(scene, x, y, texture);
        scene.add.existing(this);
        scene.physics.add.existing(this);
        this.setDisplaySize(sizeX * displayFactor, sizeY * displayFactor);
    }
}


export class player extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {

        super(scene, x, y, texture, sizeX, sizeY, 3);

        this.speed = 200;
        this.velX = 0;
        this.velY = -300;
        this.acceleration = 200;
        this.friction = 700;
        this.maxSpeed = 300;

        this.setCollideWorldBounds(true);
        this.setVelocity(0, 0);
    }
    handleInput(keys) {
        this.velX = 0;
        if (keys.d.isDown) {
             this.velX++; 
            }
        if (keys.a.isDown) {
             this.velX--; 
            }

        if (keys.w.isDown && this.body.blocked.down) {
            this.setVelocityY(-300);
        }
    }
    move(delta) {
        if (this.velX !== 0) {
            this.setVelocityX(
                Phaser.Math.Clamp(
                    this.body.velocity.x + this.velX * this.acceleration * delta / 1000,
                    -this.maxSpeed,
                    this.maxSpeed
                )
            );
        } else {
            const vx = this.body.velocity.x;
            const deceleration = this.friction * delta / 1000;

            if (Math.abs(vx) <= deceleration) {
                this.setVelocityX(0);
            } else {
                this.setVelocityX(vx - Math.sign(vx) * deceleration);
            }
        }
    }
}