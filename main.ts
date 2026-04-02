input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 40; index++) {
        left = randint(-100, 100)
        right = randint(-100, 100)
        cuteBot.motors(left, right)
        basic.pause(1000)
    }
})
input.onButtonPressed(Button.B, function () {
    for (let index = 0; index < 20; index++) {
        left = randint(-100, 100)
        right = randint(-100, 100)
        time = randint(200, 2000)
        cuteBot.motors(left, right)
        basic.pause(time)
    }
})
let time = 0
let right = 0
let left = 0
basic.showIcon(IconNames.Heart)
basic.forever(function () {
	
})
