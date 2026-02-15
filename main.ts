irRemote.connectInfrared(DigitalPin.P16)
basic.forever(function on_forever() {
    serial.writeNumber(irRemote.returnIrButton())
    if (irRemote.isIrButtonPressed(IrButton.Ok)) {
        serial.writeString("TEST")
    }
    
    basic.pause(1000)
})
