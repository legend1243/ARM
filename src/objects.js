import { playSfx, STYLE } from "./assets.js";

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
    constructor(scene, x, y, texture, sizeX, sizeY, hp) {

        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.hp = hp;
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
        this.reloadSoundPlayed = false;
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
            //this.setTint(0xff5555);
        } else {
            this.clearTint();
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
            playSfx(scene, 'shot', { volume: 0.2 });
            this.shoot(scene);
            this.shoot_delay = this.shoot_interval;
            this.reloadSoundPlayed = false;

        }
        if (keys.w.isDown && this.body.blocked.down) {
            playSfx(scene, 'jump', { volume: 0.2 });
            this.setVelocityY(-500);
        }
        if (this.shoot_delay > 0 && keys.space.isUp) {
            if (!this.reloadSoundPlayed && this.shoot_delay <= 200) {
                playSfx(scene, 'reload', { volume: 0.2 });
                this.reloadSoundPlayed = true;
            }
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
        let b;
        if (this.bullet_group.getLength() < 100) {
            b = new bullet(scene, centerX + offX * this.direction, centerY, 'ball', 16, 16);
            this.bullet_group.add(b);
            //console.log(this.bullet_group.getLength());
        }
        else {
            console.log("Bullet count hit max");
            return;
        }
        b.move(this.direction);
    }
    onHit(scene, damage) {
        if (this.creative_mode) return;
        if (damage <= 0 || this.invincible > 0) return;
        this.invincible = this.invincibleTime;
        this.hp -= damage;
        if (this.hp <= 0) {
            scene.shakeWorld(150, 0.15);
            scene.scene.start('gameover',{level:scene.level});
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

        this.direction = direction;
        this.setVelocityX(direction * this.speed);
    }
    checkOoB(scene) {
        const view = scene.cameras.main.worldView;
        const isOffScreen =
            this.body.x < view.left ||
            this.body.x > view.right ||
            this.body.y < view.top ||
            this.body.y > view.bottom;
        if (Math.abs(this.posori - this.x) > 1000 || isOffScreen) {
            this.onHit();
        }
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

export class decoration extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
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
        //console.log(this.hp);
        if (this.hp <= 0) {
            scene.shakeWorld(150, 0.15);
            this.destroy();
        }
    }
}

export class crank extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.sizeX = sizeX;
        this.sizeY = sizeY;
        this.body.setImmovable(true);
        this.body.setAllowGravity(false);
        this.handle = new handle(scene, this.body.center.x, this.body.center.y - 121 / 2, 'handle', 36, 151
        );
        this.crank_label = scene.add.text(this.body.center.x, this.body.center.y + sizeY / 2 + 30, 'crank', {
            ...STYLE, fontSize: '30px', color: '#000000', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);
        this.selected = false;
        this.setInteractive();
        this.on('pointerover', () => {
            this.setDisplaySize(this.sizeX * 1.1, this.sizeY * 1.1)
            this.handle.setDisplaySize(this.handle.sizeX * 1.1, this.handle.sizeY * 1.1)
            //this.crank_label.setVisible(false);
        });
        this.on('pointerout', () => {
            this.setDisplaySize(this.sizeX, this.sizeY)
            this.handle.setDisplaySize(this.handle.sizeX, this.handle.sizeY)
            this.crank_label.setVisible(true);
        });
        this.on('pointerdown', () => {
            playSfx(scene, 'crank', { volume: 0.7 });
            this.handle.rotate(360,()=>{
                this.selected = true;
                //console.log("hi");
            });
        });
    }

}

export class puppet extends object {
    constructor(scene, x, y, texture, sizeX, sizeY, value, name, audio) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.sizeX = sizeX;
        this.sizeY = sizeY;
        this.body.setImmovable(true);
        this.body.setAllowGravity(false);
        this.selected = false;
        this.value = value;
        this.name = name;
        this.audio = audio;
        this.label = scene.add.text(this.body.center.x, this.body.center.y - sizeY/2-40, `${this.name}\nHP: ${this.value}`, {
            ...STYLE, fontSize: '14px', color: '#ffffff96', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);

        this.setInteractive();
        this.over = false;
        this.on('pointerover', () => {
            
            this.setDisplaySize(this.sizeX * 1.2, this.sizeY * 1.2)
            if(this.over == false)playSfx(scene,this.audio);
            //this.label.setVisible(false);
            this.over = true;
        });
        this.on('pointerout', () => {
            this.over = false;
            this.setDisplaySize(this.sizeX, this.sizeY);
            //this.label.setVisible(true);
        });
        this.on('pointerdown', () => {
            this.selected = true;
            scene.player_hp-=this.value;
            this.setVisible(false);
            this.label.setVisible(false);
        });
    }

}


class handle extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.sizeX = sizeX;
        this.sizeY = sizeY;
        this.body.setImmovable(true);
        this.body.setAllowGravity(false);
        this.setOrigin(0.5, 0);
    }
    rotate(degree,onDone) {
        this.scene.tweens.add({
            targets: this,
            angle: degree,
            duration: 3000,
            ease: 'ease-in',
            onComplete: () => onDone?.()
        });
    }
}

export class lever extends object {
    constructor(scene, x, y, texture, sizeX, sizeY, text) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.sizeX = sizeX;
        this.sizeY = sizeY;
        this.body.setImmovable(true);
        this.body.setAllowGravity(false);
        this.handle = new lever_handle(scene, this.body.center.x, this.body.center.y, 'lever', 36, 165
        );
        this.crank_label = scene.add.text(this.body.center.x, this.body.center.y + sizeY / 2 + 30, text, {
            ...STYLE, fontSize: '30px', color: '#000000', align: 'center', lineSpacing: 15
        }).setOrigin(0.5).setDepth(21);
        this.selected = false;
        this.setInteractive();
        this.on('pointerover', () => {
            this.setDisplaySize(this.sizeX * 1.1, this.sizeY * 1.1)
            this.handle.setDisplaySize(this.handle.sizeX * 1.1, this.handle.sizeY * 1.1)
            this.crank_label.setVisible(true);
        });
        this.on('pointerout', () => {
            this.setDisplaySize(this.sizeX, this.sizeY)
            this.handle.setDisplaySize(this.handle.sizeX, this.handle.sizeY)
            this.crank_label.setVisible(true);
        });
        this.setDepth(100);
        this.push = true;
        this.on('pointerdown', () => {
            //console.log(this.push)
            if(this.push && this.selected == false && scene.total_hp !=scene.player_hp){
                this.push = false
                this.handle.push();
                this.selected = true;
            }
            else{
                this.push = true
                this.handle.reset();
                this.selected = false;
            }
            
        });
    }

}

class lever_handle extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.sizeX = sizeX;
        this.sizeY = sizeY;
        this.body.setImmovable(true);
        this.body.setAllowGravity(false);
        this.setOrigin(0.5, 1);
        this.setAngle(-90);
    }
    push() {
        this.scene.tweens.add({
            targets: this,
            angle: 90,
            duration: 1000,
            ease: 'ease-in'
        });
    }

    reset() {
        this.scene.tweens.add({
            targets: this,
            angle: -90,
            duration: 1000,
            ease: 'ease-in'
        });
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

        this.flash = 0;
        this.sentient_level = 0;
        this.dashTime = 0;
        this.dashCooldown = 0;
        this.total_hp = hp;
        this.hp = hp;
        this.atk = 20;
        this.speed = 100;
        this.attackInterval = 1000;
        this.attackCounter = 1000;
        this.jumpStrength = -500;
        this.bar_w = this.total_hp;
        this.hp_box = scene.add.rectangle(0, 0, this.bar_w + 6, 30, 0x000000).setDepth(300);
        this.hp_label = scene.add.rectangle(0, 0, this.bar_w, 24, 0x7d0101)
            .setOrigin(0, 0.5).setDepth(301);
        this.updateBar();
    }
    onHit(scene, damage) {
        this.hp -= damage;
        const hp = this.total_hp;
        this.flash = 300;

        if (this.hp <= 0) {
            scene.shakeWorld(150, 0.15);
            scene.enemy_group.remove(this);
            this.hp_box.destroy();
            this.hp_label.destroy();

            this.destroy();
            return hp / 10;
        }
        return 0;
    }
    attack(delta) {
        this.attackCounter -= delta;

        if (this.attackCounter > 0) {
            return 0;
        }

        this.attackCounter += this.attackInterval;
        return this.atk;
    }
    updateBar() {
        const x = this.body.center.x;
        const y = this.body.y - 30;
        this.hp_box.setPosition(x, y);
        this.hp_label.setPosition(x - this.bar_w / 2, y);
        this.hp_label.width = Math.max(0, this.hp);
    }
    sentientMove(player, delta) {
        this.updateBar();
        if (this.flash > 0) {
            //this.setVelocityX(player.body.x * 200);
            this.flash = Math.max(0, this.flash - delta);
            this.setAlpha(Math.floor(this.flash / 60) % 2 ? 0.4 : 1);

        }
        //console.log(this.sentient_level);
        switch (this.sentient_level) {
            case 0:
                this.stupidMove(player);
                break;
            case 1:
                this.lessStupidMove(player);
                break;
            case 2:
                this.fastMove(player, delta);
                break;
            case 3:
                this.smarterMove(player, delta);
                break;
            default:
                break;
        }
    }
    stupidMove(player) {
        const deadzone = 6;

        const dx = player.body.center.x - this.body.center.x;
        const dir = Math.sign(dx);

        if (Math.abs(dx) > 1200) {
            this.setVelocityX(0);
            return;
        }
        if (Math.abs(dx) < deadzone) {
            this.setVelocityX(0);
            return;
        }
        this.setVelocityX(dir * this.speed + Math.random() * 10);
        this.setFlipX(dir > 0 ? false : true);
    }
    lessStupidMove(player) {
        const deadzone = 6;

        const dx = player.body.center.x - this.body.center.x;
        const dy = player.body.center.y - this.body.center.y;
        const dir = Math.sign(dx);

        if (Math.abs(dx) > 1200 || Math.abs(dy) > 300) {
            this.setVelocityX(0);
            return;
        }
        if (Math.abs(dx) < deadzone) {
            this.setVelocityX(0);
            return;
        }
        this.setVelocityX(dir * this.speed + Math.random() * 10);
        this.setFlipX(dir > 0 ? false : true);

        const onGround = this.body.blocked.down || this.body.touching.down;
        const hitWall = this.body.blocked.left || this.body.blocked.right;
        if (onGround && (dy <= -150 || hitWall || Math.floor(Math.random() * 100) <= 5)) {
            this.setVelocityY(this.jumpStrength);
            this.setVelocityX(dir * this.speed / 3);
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
            //console.log("Hi");
            this.setVelocityX(dir * this.speed * 5);
            return;
        }
        if (Math.abs(dx) < 500 && Math.abs(dx) > 250 && this.dashCooldown === 0 && onGround) {
            this.dashTime = 400;
            this.dashCooldown = 600;
        }

        if (Math.abs(dx) > 1200 || Math.abs(dy) > 300) {
            this.setVelocityX(0);
            return;
        }

        if (Math.abs(dx) < deadzone) {
            this.setVelocityX(0);
            return;
        }
        this.setVelocityX(dir * this.speed + Math.random() * 10);
        this.setFlipX(dir > 0 ? false : true);


        // || this.body.touching.left || this.body.touching.right;
        if (onGround && (dy <= -150 || hitWall)) {
            this.setVelocityY(this.jumpStrength);
        }
    }
    smarterMove(player, delta) {

        const standOff = 250;
        const deadzone = 20;
        const px = player.body.center.x;

        const pdx = px - this.body.center.x;
        const dy = player.body.center.y - this.body.center.y;
        if (Math.abs(pdx) > 1200 || Math.abs(dy) > 300) {
            this.setVelocityX(0);
            return;
        }

        const targetX = px + player.velX * standOff;
        const dx = targetX - this.body.center.x;

        if (Math.abs(dx) < deadzone) {
            this.setVelocityX(0);
        } else {
            this.setVelocityX(Math.sign(dx) * this.speed * 4);
        }

        this.setFlipX(pdx < 0);

        const onGround = this.body.blocked.down || this.body.touching.down;
        const hitWall = this.body.blocked.left || this.body.blocked.right;
        if (onGround && (dy <= -150 || hitWall || Math.floor(Math.random() * 100) == 3)) {
            this.setVelocityY(this.jumpStrength);
        }
    }
}

export class portal extends object {
    constructor(scene, x, y, texture, sizeX, sizeY) {
        super(scene, x, y, texture, sizeX, sizeY, 1);
        this.body.setImmovable(true);
        this.body.setAllowGravity(false);
        this.setVelocity(0, 0);
        this.total_hp = 60;
        this.hp = this.total_hp;
        this.bar_w = this.total_hp;
        this.hp_box = scene.add.rectangle(0, 0, this.bar_w + 6, 30, 0x000000).setDepth(300);
        this.hp_label = scene.add.rectangle(0, 0, this.bar_w, 24, 0x3deb34)
            .setOrigin(0, 0.5).setDepth(301);
        this.e = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.e_countdown = 0;
        this.e_interval = 500;
        this.updateBar();
    }
    handleOUT(scene, delta) {
        //console.log(this.e_countdown);
        if (this.e.isDown && this.e_countdown <= 0) {

            this.e_countdown = this.e_interval;
            this.hp -= 20;

        } else if (this.e.isUp && this.e_countdown > 0 && this.e_countdown <= this.e_interval) {
            this.e_countdown -= delta;
        }
        if (this.hp <= 0) {
            scene.shakeWorld(150, 0.15);
            //console.log(scene.player.hp);
            if(scene.level<11){
                scene.scene.start('lift', { level: scene.level, player_hp: scene.player.hp });
            }else{
                scene.scene.start('win',{
                player_hp: scene.player_hp,
                num: scene.num,
                founder: scene.founder
            });
            }
        }
        this.updateBar()
    }
    updateBar() {
        const x = this.body.center.x;
        const y = this.body.y - 30;
        this.hp_box.setPosition(x, y);
        this.hp_label.setPosition(x - this.bar_w / 2, y);
        this.hp_label.width = Math.max(0, this.hp);
    }
}