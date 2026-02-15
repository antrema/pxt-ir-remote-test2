irRemote.connectInfrared(DigitalPin.P0)
basic.forever(function on_forever() {
    if (irRemote.isIrButtonPressed(IrButton.Ok)) {
        serial.writeString("TEST")
    }
    
    basic.pause(1000)
})
