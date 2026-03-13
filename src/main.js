// Intellisence built-in when installed using npm
// If not, intellisence might not pickup on variable names etc
import Phaser from "phaser";

// Import scenes from its files
import TitleScreen from "./scenes/TitleScreen";
import Game from "./scenes/Game";

// Optional configs we set for Phaser.Game below
// Check docs for full configs
const config = {
    width: 800,
    height: 500,
    // Tells Phaser to use Canvas or WebGL automatically
    type: Phaser.AUTO,
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 0 },
            // debug: true
        }
    }
}

const game = new Phaser.Game(config)

// Add scene. (string key, scene object)
game.scene.add("titlescreen", TitleScreen)
game.scene.add("game", Game)

// Start scene
// game.scene.start("titlescreen")
game.scene.start("game")