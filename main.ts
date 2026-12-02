// Lógica

function send(){ // Envía mensaje / Duplica local
    radio.sendNumber(1)
    showLocal()
}

function recieve(){ // Recibe señal
    showPing()
}


// Hardware
function showLocal(){
    basic.showLeds(`
    . . . . #
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
}

function showPing() {
    basic.showLeds(`
    # . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
}


// Bucles
let enableLeds = false
function main() {
    if (input.buttonIsPressed(Button.A) && !sent){
        send()
        sent = true
    } else {
        basic.clearScreen()
        sent = false
    }

    radio.setGroup(9)
}

radio.onReceivedNumber(function (receivedNumber: 1) {
    recieve()
})

basic.forever(main)