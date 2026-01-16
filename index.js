const inputOne = document.querySelector(".input_one")
const inputTwo = document.querySelector(".input_two")
const javob = document.querySelector(".javob_qutisi")


function javobChiqarish() {
    let start = Number(inputOne.value)
    let end = Number(inputTwo.value)
    let sonlar = []

    for (let i = start; i < end; i++) {
        let n = 0
        if (i >= 2) {
            for (let j = 2; j < i; j++) {
                if (i % j === 0) {
                    n++
                }
            }
        }

        if (n == 0 && i >= 2) {
            sonlar.push(i)
        }

        n = 0
    }

    javob.textContent = sonlar.join(", ")
}