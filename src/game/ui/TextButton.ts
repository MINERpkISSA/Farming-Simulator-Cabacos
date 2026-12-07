import { GameObjects, Scene } from 'phaser';
import { playSound } from '../services/SoundService';
import { createPixelNineSlice } from './PixelNineSlice';

export type TextButton = GameObjects.Container & {
    label: GameObjects.Text;
};

export function createTextButton(
    scene: Scene,
    x: number,
    y: number,
    width: number,
    height: number,
    label: string,
    onClick: () => void,
    isSelected = false,
    playClickSound = true
): TextButton {
    const buttonHeight = Math.min(height, 39);
    const fontSize = Math.min(22, Math.max(13, Math.floor(buttonHeight * 0.5)));
    const background = createPixelNineSlice(
        scene,
        'button',
        width,
        buttonHeight,
        3,
        2,
        'trimmed'
    );

    if (isSelected) {
        background.setTint(0xffd06a);
    }

    const text = scene.add.text(0, -2, label, {
        fontFamily: 'Arial Black',
        fontSize,
        color: '#fff4d7',
        stroke: '#1a100b',
        strokeThickness: Math.max(2, Math.floor(fontSize / 7)),
        align: 'center'
    }).setOrigin(0.5).setResolution(2);

    const button = scene.add.container(x, y, [background, text])
        .setSize(width, buttonHeight)
        .setInteractive({
            hitArea: {
                x: -width / 2,
                y: -buttonHeight / 2,
                width,
                height: buttonHeight
            },
            hitAreaCallback: (area: { x: number; y: number; width: number; height: number }, hitX: number, hitY: number) =>
                hitX >= area.x
                && hitX <= area.x + area.width
                && hitY >= area.y
                && hitY <= area.y + area.height,
            useHandCursor: true
        }) as TextButton;

    button.label = text;

    button.on('pointerover', () => {
        if (!isSelected) {
            background.setTint(0xffd09a);
        }
    });

    button.on('pointerout', () => {
        if (!isSelected) {
            background.clearTint();
        }
    });

    const activate = () => {
        if (playClickSound) {
            playSound(scene, 'select');
        }

        onClick();
    };

    let lastPointerUpAt = Number.NEGATIVE_INFINITY;
    button.on('pointerup', () => {
        lastPointerUpAt = performance.now();
        activate();
    });

    const canvas = scene.game.canvas;
    const handleCanvasClick = (event: MouseEvent) => {
        if (performance.now() - lastPointerUpAt < 500 || !scene.sys.isActive()) {
            return;
        }

        let parent: GameObjects.Container | null = button;
        while (parent) {
            if (!parent.visible || !parent.active) {
                return;
            }

            parent = parent.parentContainer;
        }

        const canvasBounds = canvas.getBoundingClientRect();
        const x = (event.clientX - canvasBounds.left) * scene.scale.width / canvasBounds.width;
        const y = (event.clientY - canvasBounds.top) * scene.scale.height / canvasBounds.height;

        if (button.getBounds().contains(x, y)) {
            activate();
        }
    };

    // Phaser buttons share one canvas, so use its native click as a fallback.
    canvas.addEventListener('click', handleCanvasClick);
    scene.events.once('shutdown', () => {
        canvas.removeEventListener('click', handleCanvasClick);
    });

    return button;
}
