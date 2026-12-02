function main(){
    input.onButtonPressed(Button.A, send)

    radio.setGroup(9)
}

function send(){
    radio.sendNumber(1)
}

radio.onReceivedNumber(function (receivedNumber: 1) {
    basic.showLeds(`
    . . . . .
    . . . . .
    . . # . .
    . . . . .
    . . . . .
    `)
})

main()
