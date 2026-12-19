const targyakDOM = document.querySelectorAll("#targyak div")

let targyak = [0, 0, 0, 0, 0, 0]
let szabadTarhely = 0



console.log("szabad " + szabadTarhely);


targyak[0] = 1
targyak[1] = 2

for (let i = 0; i < targyak.length; i++) {
    console.log(targyak[i])
    if  (targyak[i] == 1) {
        targyakDOM[i].innerHTML = `<img src="assets/szilveszter-kard.png"></img>`
        console.log(targyakDOM[i])
    } else if (targyak[i] == 2) {
        targyakDOM[i].innerHTML = `<img src="assets/coin.png"></img>`
    } else {
        targyakDOM[i].innerHTML = `<img src="assets/atlatszo.png"></img>`
    }
}

console.log(targyakDOM)
console.log(targyak)