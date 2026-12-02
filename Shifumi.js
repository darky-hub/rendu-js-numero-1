//1ere fonction:
//role:sortir un signe au hasard entre les 3
//parametre: 
//return:soit papier cailloux ciseaux

let signes= ["papier","cailloux","ciseaux"]

/*
function getRandomsignes(max) {
  return Math.floor(Math.random(0,1,2) * max);
}

console.log(getRandomsignes(3));*/



let nombreAleatoire = Math.floor(Math.random() * 3)
// nombreAleatoire ne contiendra que 0, 1 ou 2

//console.log(nombreAleatoire)
let signesordi= signes[nombreAleatoire]

console.log(signesordi)

let jouer=prompt("entrer ce que vous voulez jouer")

if (jouer==="papier"&& signeordi==="cailloux") {
alerte("bravo, tu as gagner")
}
else(jouer==="papier"&&signeordi==="papier") {
    alerte("EGALITER!")
}
else(jouer==="papier"&&signeordi==="ciseaux") {
    alerte("Mince, tu as perdue")
}

if(jouer==="pierre"&&signeordi==="ciseaux"){
    alerte("bravo tu as gagner")
}

else(jouer==="pierre"&&signeordi==="feuille"){
    alerte("Mince tu as perdue")
}

else(jouer==="pierre"&&&signeordi==="pierre"){
    alerte("EGALITER")
}

if


