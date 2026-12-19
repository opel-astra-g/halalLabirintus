const pages = {
  1: {
    text: `Miután öt percet haladtál lassan az alagútban, egy kőasztalhoz érsz, amely a bal oldali fal mellett áll. Hat doboz van rajta, egyikükre a te neved festették. Ha kiakarod nyitni a dobozt, lapozz a 270-re. Ha inkább tovább haladsz észak felé, lapozz a 66- ra.`,
    choices: [
      { text: "Kinyitod a dobozt", page: 270 },
      { text: "Továbbhaladsz észak felé", page: 66 }
    ]
  },

  56: {
    text: `Látod, hogy az akadály egy széles, barna, sziklaszerű tárgy. Megérinted, és meglepve tapasztalod, hogy lágy, szivacsszerű. Ha át szeretnél mászni rajta, lapozz a 373-ra. Ha ketté akarod vágni a kardoddal, lapozz a 215-re.`,
    choices: [
      { text: "Átmászol rajta", page: 373 },
      { text: "Kettévágod a kardoddal", page: 215 }
    ]
  },

  66: {
    text: `Néhány perc gyaloglás után egy elágazáshoz érsz az alagútban. Egy, a falra festett fehér nyíl nyugatfelé mutat. A földön nedves lábnyomok jelzik, merre haladtak az előtted járók. Nehéz biztosan megmondani, de úgy tűnik, hogy három közülük a nyíl irányába halad, míg egyikük úgy döntött, hogy keletnek megy. Ha nyugat felé kívánsz menni, lapozz a 293-ra. Ha keletnek, lapozz a 56-re.`,
    choices: [
      { text: "Nyugat felé mész", page: 293 },
      { text: "Kelet felé mész", page: 56 }
    ]
  },

  137: {
    text: `Ahogy végigmész az alagúton, csodálkozva látod, hogy egy jókora vasharang csüng alá a boltozatról.`,
    choices: []
  },

  215: {
    text: `Kardod könnyedén áthatol a spóragolyó vékonykülső burkán. Sűrű barna spórafelhő csap ki a golyóból, és körülvesz. Némelyik spóra a bőrödhöz tapad, és rettenetes viszketést okoz. Nagy daganatok nőnek az arcodon és karodon, és a bőröd mintha égne. 2 ÉLETERŐ pontot veszítesz. Vadul vakarózva átléped a leeresztett golyót, és keletnek veszed az utad.`,
    choices: []
  },

  270: {
    text: `A doboz teteje könnyedén nyílik. Benne két aranypénzt találsz, és egy üzenetet, amely egy kis pergamenen neked szól. Előbb zsebre vágod az aranyakat, aztán elolvasod az üzenetet: - „Jól tetted. Legalább volt annyi eszed, hogy megállj és elfogadd az ajándékot. Most azt tanácsolom neked, hogy keress és használj különféle tárgyakat, ha sikerrel akarsz áthaladni Halállabirintusomon.” Azaláírás Szukumvit. Megjegyzed a tanácsot, apródarabokra téped a pergament, és tovább mészészak felé. Lapozz a 66-ra.`,
    choices: [
      { text: "Továbbmész észak felé", page: 66 }
    ]
  },

  293: {
    text: `A három pár nedves lábnyomot követve az alagútnyugati elágazásában hamarosan egy újabb el-ágazáshoz érsz. Ha továbbmész nyugat felé a lábnyomokat követve, lapozz a 137-re. Ha inkább észak felé mész a harmadik pár lábnyom után, lapozz a 387-re.`,
    choices: [
      { text: "Nyugat felé követed a lábnyomokat", page: 137 },
      { text: "Észak felé mész a harmadik pár lábnyom után", page: 387 }
    ]
  },

  373: {
    text: `Fölmászol a lágy sziklára, attól tartasz, hogy bár-melyik pillanatban elnyelhet. Nehéz átvergődni rajta, mert puha anyagában alig tudod a lábadat emelni, de végül átvergődsz rajta. Megkönnyebbülten érsz újra szilárd talajra, és fordulsz kelet felé.`,
    choices: []
  },

  387: {
    text: `Hallod, hogy elölről súlyos lépések közelednek. Egy széles, állatbőrökbe öltözött, kőbaltás, primitívlény lép elő. Ahogy meglát, morog, a földre köp, majd a kőbaltát felemelve közeledik, és mindennek kinéz, csak barátságosnak nem. Előhúzod kardodat, és felkészülsz, hogy megküzdj a Barlangi Emberrel.`,
    choices: []
  }
};

// console.log(pages[1].text)
// console.log(pages[1].choices[0].text)
// console.log(pages[1].choices[0].page)


const targyakDOM = document.querySelectorAll("#targyak div")

let targyak = [0, 0, 0, 0, 0, 0]
let szabadTarhely = 0

//targyak[0] = 1
//targyak[1] = 2


let gombok = document.querySelectorAll("#valasztasok button")
let szoveg = document.querySelector("#szoveg p")
const hatter = document.querySelector("main")

let JelenOldal = 1
logika(JelenOldal)

let slotok = document.querySelectorAll("#targyak div")

gombok[0].addEventListener("click", () => logika(gombok[0].id))
gombok[1].addEventListener("click", () => logika(gombok[1].id))

function logika(oldal) {
  if (oldal !== "") {
    JelenOldal = Number(oldal)

    if (JelenOldal == 1) {
      targyak = [0, 0, 0, 0, 0, 0]
      targyak[0] = 1
    } else if (JelenOldal == 270) {
      targyak[1] = 2
      targyak[2] = 2
    } else if (JelenOldal == 215) {
      targyak[0] = 0
    }

    for(let i = 0; i < targyak.length-1; i++) {
      if (targyak[i] == 0 && targyak[i+1] !== 0) {
          targyak[i] = targyak[i+1]
          targyak[i+1] = 0
          i = 0
      }
    }
    console.log(targyak);
    

    for (let i = 0; i < targyak.length; i++) {
      if  (targyak[i] == 1) {
          targyakDOM[i].innerHTML = `<img src="assets/szilveszter-kard.png"></img>`
      } else if (targyak[i] == 2) {
          targyakDOM[i].innerHTML = `<img src="assets/coin.png"></img>`
      } else {
          targyakDOM[i].innerHTML = `<img src="assets/atlatszo.png"></img>`
      }
    }

    szoveg.textContent = pages[oldal].text
    hatter.style.backgroundImage = `url(assets/${oldal}.png)`
    

    if (pages[oldal].choices.length !== 0 ) {
      gombok[0].textContent = pages[oldal].choices[0].text + " (" + pages[oldal].choices[0].page + ")"
      gombok[0].id = pages[oldal].choices[0].page
    } else {
      gombok[0].textContent = "Vége"
      gombok[0].id = "1"
    }

    if (pages[oldal].choices.length == 2 ) {
      gombok[1].textContent = pages[oldal].choices[1].text + ` (${pages[oldal].choices[1].page})`
      gombok[1].id = pages[oldal].choices[1].page
    } else {
      gombok[1].textContent = "-"
      gombok[1].id = ""
    }
  }
  
}

console.log(pages[270]);