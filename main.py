irRemote.connect_infrared(DigitalPin.P16)

def on_forever():
    serial.write_number(irRemote.return_ir_button())
    if irRemote.is_ir_button_pressed(IrButton.OK):
        serial.write_string("TEST")
    basic.pause(1000)
basic.forever(on_forever)
