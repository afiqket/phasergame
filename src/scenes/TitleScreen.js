import Phaser from "phaser";

// This is a scene. It must extend from Phaser.scene 
// All scenes have preload() and create()
export default class TitleScreen extends Phaser.Scene
{
    preload()
    {

    }

    create()
    {
        // Add text (x, y, string). x y is in pixels of the canvas
        const text = this.add.text(400, 250, "Hello, World!") 
        // Set origin of text (x, y) 0 to 1. By default it is 0, 0.
        // ie. The leftmost pixel of the text will be at (400, 250)
        // setOrigin sets it so that the middle of the text will be at
        // (400,250)
        text.setOrigin(0.5, 0.5) 
    }
}