import Phaser, { Scene } from "phaser";

// scene for the main game
export default class Game extends Phaser.Scene
{
    preload()
    {

    }

    create()
    {
        // Add circle (x, y, radius, color, alpha (1 for solid))

        // Type comments to help intellisense
        /** @type {ball: Phaser.Physics.Arcade.Body} */
        const ball = this.add.circle(400, 250, 10, 0xffffff, 1)

        // Add to physics engine
        this.physics.add.existing(ball)

        // Set so that it collides with world bounds
        // (bounce?, percent x, percent y)
        ball.body.setCollideWorldBounds(true, 1, 1)

        // (x, y)
        ball.body.setVelocity(-200, 0)

        // Set it to bounce on colliders
        ball.body.setBounce(1, 1)

        // (x, y, width, height, color, alpha)
        const paddleLeft = this.add.rectangle(50, 250, 30, 100, 0xffffff, 1)

        // second arg: static body?  
        this.physics.add.existing(paddleLeft, true)

        // Collider for physics objects
        this.physics.add.collider(paddleLeft, ball)
    }
}