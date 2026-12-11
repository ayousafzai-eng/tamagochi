input.onGesture(Gesture.TiltLeft, function () {
    music.play(music.stringPlayable("C5 C C5 C C5 C C5 C ", 120), music.PlaybackMode.InBackground)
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
})
input.onGesture(Gesture.TiltRight, function () {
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
        . . # . .
        . . # . .
        . # # # .
        # # # # #
        # # # # #
        `)
})
