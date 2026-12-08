class object extends Phaser.Physics.Arcade.Image {
    constructor(scene, x, y, texture, sizeX = 16, sizeY = 16, displayFactor = 1) {
        super(scene, x, y, texture);
        scene.add.existing(this);
        scene.physics.add.existing(this);
        //this.body.setSize(sizeX * displayFactor, sizeY * displayFactor);
        this.setDisplaySize(sizeX * displayFactor, sizeY * displayFactor);
        this.body.setSize(
            this.width,
            this.height
        );
    }
}


export class player extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {

        super(scene, x, y, texture, sizeX, sizeY, 1);

        this.speed = 200;
        this.velX = 0;
        this.velY = -300;
        this.acceleration = 300;
        this.friction = 800;
        this.maxSpeed = 250;
        this.inputDelay = 100;
        this.creative_mode = false;
        this.setCollideWorldBounds(true);
        this.setVelocity(0, 0);
    }
    handleInput(keys) {
        this.inputTimer = this.inputDelay;
        this.velX = 0;
        if (this.creative_mode) {
            this.body.setAllowGravity(false);
            this.setVelocity(0, 0);
            if (keys.d.isDown) {
                this.setVelocityX(500);
            }
            if (keys.a.isDown) {
                this.setVelocityX(-500);
            }
            if (keys.w.isDown) {
                this.setVelocityY(-500);
            }
            if (keys.s.isDown) {
                this.setVelocityY(500);
            }
            return;
        }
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
        if (this.creative_mode) {
            return;
        }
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
        if (this.body.velocity.y > 0) {
            // Falling down: apply heavier gravity for a snappy landing
            this.body.setGravityY(900);
        } else {
            // Rising up: use normal gravity
            this.body.setGravityY(600);
        }
    }
    handleCollision(platform) {
        this.scene.physics.add.collider(this, platform);
    }
}


export class platform extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.body.setImmovable(true);
        this.body.setAllowGravity(false);
    }

}