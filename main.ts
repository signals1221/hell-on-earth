//  Trigger when "#" is received
serial.onDataReceived(serial.delimiters(Delimiters.Hash), function on_data_received() {
    
    //  Step 1: Read serial data until "$"
    shop = serial.readUntil(serial.delimiters(Delimiters.Dollar))
    basic.showString(shop)
    //  Step 2: Remove "#" manually (since .replace() is unreliable)
    let cleaned = ""
    for (let char of shop) {
        if (char != "#") {
            cleaned += char
        }
        
    }
    shop = cleaned
    basic.showString(shop)
    //  Step 3: Split at "APB"
    seni = _py.py_string_split(shop, "APB")
    //  Step 4: Defensive check before assigning
    if (seni.length >= 2) {
        hour = seni[0]
        minutes = seni[1]
        basic.showString("H:" + hour)
        basic.showString("M:" + minutes)
        basic.showString("Hour: " + ("" + hour) + " Minute: " + ("" + minutes))
    } else {
        basic.showString("ERR")
        serial.writeLine("Split failed. Data: " + shop)
    }
    
})
//  Initialize variables
let minutes = ""
let hour = ""
let seni = []
let shop = ""
//  Keep the program alive
basic.forever(function on_forever() {
    
})
