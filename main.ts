input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        # # # # #
        . . . . .
        . . . . .
        `)
    game.addLife(-1)
    game.addScore(-1)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . # . .
        . . # . .
        # # # # #
        . . # . .
        . . # . .
        `)
    game.addLife(1)
    game.addScore(1)
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    for (let index = 0; index < 4; index++) {
        music.play(music.stringPlayable("B B - B - B - B ", 1128), music.PlaybackMode.UntilDone)
    }
    music.play(music.createSoundExpression(
    WaveShape.Sawtooth,
    5000,
    2710,
    95,
    95,
    500,
    SoundExpressionEffect.None,
    InterpolationCurve.Linear
    ), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("B B A - A - - - ", 204), music.PlaybackMode.UntilDone)
})
