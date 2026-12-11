input.onGesture(Gesture.TiltLeft, function () {
    music.play(music.stringPlayable("C5 C C5 C C5 C C5 C ", 120), music.PlaybackMode.LoopingInBackground)
    basic.showLeds(`
        . . # . .
        . # . # .
        . # # # .
        . # . # .
        . # # # .
        `)
    basic.showLeds(`
        . # # # .
        . # . # .
        . # . # .
        . # # # .
        . . # . .
        `)
    basic.showLeds(`
        . # . # .
        . # . # .
        . # # # .
        . # # # .
        # . # . #
        `)
    basic.showLeds(`
        . # . # .
        . # # # .
        . . # . .
        . # # # .
        # # # # #
        `)
    basic.showLeds(`
        . # # # .
        . . # . .
        . # # # .
        # # # # #
        # # # # #
        `)
    basic.showLeds(`
        . . # . .
        . . # . .
        . # # # .
        # # # # #
        # # # # #
        `)
    basic.showLeds(`
        . # # . .
        # # # # .
        # . . # .
        . # # . .
        # # # # #
        `)
    basic.pause(500)
    basic.showLeds(`
        . . . . .
        . . # # #
        . . # # #
        . . # . .
        # # # # #
        `)
    basic.pause(500)
    basic.showLeds(`
        . . # # .
        . # # # #
        . # . . #
        . . # # .
        # # # # #
        `)
    basic.pause(500)
    basic.showLeds(`
        . . . # #
        . . # . .
        . . # . .
        . . . # #
        # # # # #
        `)
    basic.pause(500)
    basic.showLeds(`
        . . . . #
        . . . # .
        . . . # .
        . . . . #
        # # # # #
        `)
    basic.pause(500)
    basic.showLeds(`
        . # # # .
        . # . # .
        . # # # .
        . # . # .
        . . # . .
        `)
    basic.showLeds(`
        . . # . .
        . # # # .
        . # . # .
        . # . # .
        . # . # .
        `)
    basic.showLeds(`
        . # # # .
        . . # . .
        . # # # .
        . # . # .
        . # . # .
        `)
    basic.showLeds(`
        # # # # #
        . # # # .
        . . # . .
        . # # # .
        . # . # .
        `)
    basic.showLeds(`
        # # # # #
        # # # # #
        . # # # .
        . . # . .
        . # # # .
        `)
    basic.showLeds(`
        # # # # #
        # # # # #
        . # # # .
        . . # . .
        . . # . .
        `)
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        . # # # .
        . . # . .
        `)
    music.stopMelody(MelodyStopOptions.All)
    basic.clearScreen()
})
