input.onButtonPressed(Button.A, function () {
    if (toggle == 0) {
        toggle = 1
    } else {
        toggle = 0
    }
})
let toggle = 0
let Rainbow = grove.connectToWS2813Strip(DigitalPin.P1, 30)
grove.setBrightnessOnWS2813Strip(Rainbow, 10)
let range = Rainbow.range(5, 25)
range.showRainbow(1, 360)
basic.forever(function () {
    if (toggle == 1) {
        Rainbow.rotate(1)
        Rainbow.show()
        basic.pause(100)
    }
})
