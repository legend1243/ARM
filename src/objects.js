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
        scene.worldContainer.add(this);
        //scene.physics.add.collider(this, scene.platform_group);
    }
}


export class player extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {

        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.total_hp = 100;
        this.hp = 100;
        this.speed = 300;
        this.direction = 1;
        this.velX = 0;
        this.velY = -300;
        this.acceleration = 400;
        this.friction = 800;
        this.maxSpeed = 400;
        this.invincible = 0;
        this.invincibleTime = 600;
        this.creative_mode = false;
        this.bullet_group;
        this.shoot_interval = 400;
        this.shoot_delay = this.shoot_interval;
        this.setCollideWorldBounds(true);
        this.setVelocity(0, 0);
    }
    handleInput(scene, keys, delta) {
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
            if (keys.space.isDown) {
                console.log(this.body.center.x, this.body.center.y);
            }
            return;
        }
        if (this.invincible > 0) {
            this.invincible = Math.max(0, this.invincible - delta);
            scene.shakeWorld(30, 0.01);
            this.setAlpha(Math.floor(this.invincible / 80) % 2 ? 0.4 : 1);
        }
        if (keys.d.isDown) {
            this.velX++;
            this.direction = 1;
        }
        if (keys.a.isDown) {
            this.velX--;
            this.direction = -1;
        }
        if (keys.space.isDown && this.shoot_delay == 0) {
            this.shoot(scene);
            this.shoot_delay = this.shoot_interval;
        }
        if (keys.w.isDown && this.body.blocked.down) {
            this.setVelocityY(-500);
        }
        if (this.shoot_delay > 0 && keys.space.isUp) {
            this.shoot_delay = Math.max(0, this.shoot_delay - delta);
        }
    }
    handleTexture() {
        if (this.direction == 1) {
            this.setTexture('player_right');

        } else if (this.direction == -1) {
            this.setTexture('player_left');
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
            this.body.setGravityY(900);
        } else {
            this.body.setGravityY(600);
        }
    }
    shoot(scene) {
        const centerX = this.body.center.x;
        const centerY = this.body.center.y;
        const offX = 50;
        let b = new bullet(scene, centerX + offX * this.direction, centerY, 'ball', 16, 16);
        if (this.bullet_group.getLength() < 100) {
            this.bullet_group.add(b);
            //console.log(this.bullet_group.getLength());
        }
        else {
            console.log("Bullet count hit max");
        }
        b.move(this.direction);
    }
    onHit(scene, damage) {
        if(this.creative_mode)return;
        if (damage <= 0 || this.invincible > 0) return;
        this.invincible = this.invincibleTime;
        this.hp -= damage;
        console.log(this.hp);
        if (this.hp <= 0) {
            scene.shakeWorld(150, 0.15);
            scene.scene.start('game');
        }
    }
}



export class bullet extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.body.setAllowGravity(false);
        this.posori = x;
        this.damage = 50;
        this.direction = 0;
        this.speed = 1000;
    }
    move(direction) {
        if (Math.abs(this.posori - this.x) > 1000) { this.onHit() }
        this.direction = direction;
        this.setVelocityX(direction * this.speed);
    }

    onHit() {
        const dmg = this.damage;
        this.destroy();
        return dmg;
    }
}

export class platform extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        scene.platform_group.add(this);
        this.body.setImmovable(true);
        this.body.setAllowGravity(false);
        this.setVelocity(0, 0);
        this.body.moves = false;

    }
}

export class dummy extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        scene.shoot_group.add(this);
        this.hp = 100;
        this.body.setImmovable(true);
        this.body.setAllowGravity(false);
    }
    onHit(scene, damage) {
        this.hp -= damage;
        console.log(this.hp);
        if (this.hp <= 0) {
            scene.shakeWorld(150, 0.15);
            this.destroy();
        }
    }
}

export class enemy extends object {
    constructor(scene, x, y, texture, sizeX, sizeY, hp = 100) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        scene.shoot_group.add(this);
        scene.enemy_group.add(this);
        this.body.setAllowGravity(true);
        this.body.setGravityY(600);
        this.setCollideWorldBounds(true);
        this.sentient_level = 2;
        this.dashTime = 0;
        this.dashCooldown = 0;
        this.hp = hp;
        this.atk = 20;
        this.speed = 100;
        this.attackInterval = 1000;
        this.attackCounter = 1000;
    }
    onHit(scene, damage) {
        this.hp -= damage;
        console.log(this.hp);
        if (this.hp <= 0) {
            scene.shakeWorld(150, 0.15);
            scene.enemy_group.remove(this);
            this.destroy();
        }
    }
    attack(delta) {
        this.attackCounter -= delta;

        if (this.attackCounter > 0) {
            return 0;
        }

        this.attackCounter += this.attackInterval;
        return this.atk;
    }
    sentientMove(player, delta) {
        //console.log(this.sentient_level);
        switch (this.sentient_level) {
            case 0:
                this.stupidMove(player);
                break;
            case 1:
                this.lessStupidMove(player);
                break;
            case 2:
                this.fastMove(player,delta);
                break;
            default:
                break;
        }
    }
    stupidMove(player) {
        const deadzone = 6;
        
        const dx = player.body.center.x - this.body.center.x;
        const dir = Math.sign(dx);

        if (Math.abs(dx) > 1000) {
            this.setVelocityX(0);
            return;
        }
         if(Math.abs(dx)<deadzone){
            this.setVelocityX(0);
            return;
        }
        this.setVelocityX(dir * this.speed);
        this.setFlipX(dir>0?false:true);
    }
    lessStupidMove(player) {
        const deadzone = 6;
        
        const dx = player.body.center.x - this.body.center.x;
        const dy = player.body.center.y - this.body.center.y;
        const dir = Math.sign(dx);
        
        if (Math.abs(dx) > 1000 || Math.abs(dy) > 300) {
            this.setVelocityX(0);
            return;
        }
        if(Math.abs(dx)<deadzone){
            this.setVelocityX(0);
            return;
        }
        this.setVelocityX(dir * this.speed);
        this.setFlipX(dir>0?false:true);

        const onGround = this.body.blocked.down || this.body.touching.down;
        const hitWall = this.body.blocked.left || this.body.blocked.right;
        if (onGround && (dy <= -150 || hitWall)) {
            this.setVelocityY(-450);
        }
    }
    fastMove(player, delta) {
        const deadzone = 6;
        const dx = player.body.center.x - this.body.center.x;
        const dy = player.body.center.y - this.body.center.y;
        this.dashTime = Math.max(0, this.dashTime - delta);
        this.dashCooldown = Math.max(0, this.dashCooldown - delta);
        const onGround = this.body.blocked.down || this.body.touching.down;
        const hitWall = this.body.blocked.left || this.body.blocked.right;
        const dir = Math.sign(dx);

        if (this.dashTime > 0) {
            console.log("Hi");
            this.setVelocityX(dir * this.speed * 5);
            return;
        }
        if (Math.abs(dx) < 500 && Math.abs(dx) > 250 && this.dashCooldown === 0 && onGround) {
            this.dashTime = 400;
            this.dashCooldown = 600;
        }

        if (Math.abs(dx) > 1000 || Math.abs(dy) > 300) {
            this.setVelocityX(0);
            return;
        }

        if(Math.abs(dx)<deadzone){
            this.setVelocityX(0);
            return;
        }
        this.setVelocityX(dir * this.speed);
        this.setFlipX(dir>0?false:true);

        
            // || this.body.touching.left || this.body.touching.right;
        if (onGround && (dy <= -150 || hitWall)) {
            this.setVelocityY(-450);
        }
    }
}