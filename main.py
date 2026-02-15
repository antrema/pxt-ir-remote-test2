irRemote.connect_infrared(DigitalPin.P0)

def on_forever():
    if irRemote.is_ir_button_pressed(IrButton.OK):
        serial.write_string("TEST")
    basic.pause(1000)
basic.forever(on_forever)
