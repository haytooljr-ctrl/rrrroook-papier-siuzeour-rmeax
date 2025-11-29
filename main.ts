function focus () {
    chouse = randint(0, 10)
    if (chouse == 2) {
        basic.showLeds(`
            . . . . .
            . . # # #
            . # # # #
            # # . # .
            # # # # #
            `)
    } else if (0 == chouse) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    } else {
        basic.showLeds(`
            # . . . #
            . # . # .
            . # # # .
            . . # . .
            # # # # #
            `)
    }
}
input.onGesture(Gesture.Shake, function () {
    focus()
    if (chouse == 3) {
        basic.showIcon(IconNames.Yes)
        soul += 4
    } else if (chouse == 2) {
        basic.showString("t")
    } else if (false) {
        basic.showIcon(IconNames.No)
        if (chouse == 1) {
            soul += 1
        }
    }
    basic.showNumber(soul)
})
let chouse = 0
let soul = 0
soul = 0
