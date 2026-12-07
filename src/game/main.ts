import { Boot } from './scenes/Boot';
import { CropMarket } from './scenes/CropMarket';
import { GameOver } from './scenes/GameOver';
import { Game as MainGame } from './scenes/Game';
import { HouseInterior } from './scenes/HouseInterior';
import { MainMenu } from './scenes/MainMenu';
import { PauseMenu } from './scenes/PauseMenu';
import { SeedShop } from './scenes/SeedShop';
import { TownHall } from './scenes/TownHall';
import { ToolShop } from './scenes/ToolShop';
import { AUTO, Game, Scale } from 'phaser';
import { Preloader } from './scenes/Preloader';
import { SettingsMenu } from './scenes/SettingsMenu';

//  Find out more information about the Game Config at:
//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: 1280,
    height: 720,
    parent: 'game-container',
    pixelArt: true,
    render: {
        antialias: false,
        pixelArt: true,
        roundPixels: true
    },
    fps: {
        target: 60
    },
    audio: {
        noAudio: true
    },
    physics: {
        default: 'arcade',
        arcade: {
            fps: 60,
            gravity: { x: 0, y: 0 },
            debug: false
        }
    },
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH,
        width: 1280,
        height: 720,
        zoom: 1
    },
    scene: [
        Boot,
        Preloader,
        MainMenu,
        SettingsMenu,
        PauseMenu,
        MainGame,
        HouseInterior,
        CropMarket,
        SeedShop,
        ToolShop,
        TownHall,
        GameOver
    ]
};

const StartGame = (parent: string) => {

    return new Game({ ...config, parent });

}

export default StartGame;
