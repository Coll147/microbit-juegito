// == WALKIE:BIT ==
let checkConex = false


// Hardware

function makePing(){
    basic.showLeds(`
    . . . # .
    . . . # .
    . # # # .
    . # # # .
    . # # # .
    `)
    radio.sendNumber(1)
}

function makePong() {
    basic.showLeds(`
    . # . . .
    . # . . .
    . # # # .
    . # # # .
    . # # # .
    `)
}


// Logica

radio.setGroup(9)

function messageSend(){
    makePing()
    pause(100)
    basic.clearScreen()
}

function messageRecieve() {
    makePong()
    pause(100)
    basic.clearScreen()
}


function askData() {
    radio.sendNumber(2)
    radio.onReceivedValue(function(name: string, value: number) {
        if (name == "light") {
            basic.showNumber(value)
        }
    })
}

function sendData() {
    radio.sendValue("light", input.lightLevel())
    //radio.sendValue("temp", input.temperature()) <-- Opción a futuro
}


// Acciones

input.onButtonPressed(Button.A, messageSend)
input.onButtonPressed(Button.B, askData)

radio.onReceivedNumber(function (receivedNumber) {
    switch (receivedNumber) {
        case 1:
            messageRecieve()
            break;

        case 2:
            sendData()
            break;
    }
})

