def on_data_received():
    global shop, seni, hour, minutes

    # Step 1: Read serial data until "$"
    shop = serial.read_until(serial.delimiters(Delimiters.DOLLAR))
    basic.show_string(shop)

    # Step 2: Remove "#" manually (since .replace() is unreliable)
    cleaned = ""
    for char in shop:
        if char != "#":
            cleaned += char
    shop = cleaned
    basic.show_string(shop)

    # Step 3: Split at "APB"
    seni = shop.split("APB")

    # Step 4: Defensive check before assigning
    if len(seni) >= 2:
        hour = seni[0]
        minutes = seni[1]
        basic.show_string("H:" + hour)
        basic.show_string("M:" + minutes)
        basic.show_string("Hour: " + str(hour) + " Minute: " + str(minutes))
    else:
        basic.show_string("ERR")
        serial.write_line("Split failed. Data: " + shop)

# Trigger when "#" is received
serial.on_data_received(serial.delimiters(Delimiters.HASH), on_data_received)

# Initialize variables
minutes = ""
hour = ""
seni = []
shop = ""

# Keep the program alive
def on_forever():
    pass
basic.forever(on_forever)