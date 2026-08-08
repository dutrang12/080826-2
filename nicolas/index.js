let btn_esquerda = document.getElementById("esquerda");

let btn_direita = document.getElementById("direita");

let vitrine = document.getElementById("vitrine");

function arrastaEsquerda(){
    vitrine.style.transform = `translateX(0px)`
    vitrine.style.transition = "0.5s"
}

function arrastaDireita(){
    vitrine.style.transform = `translateX(-450px)`
    vitrine.style.transition = "0.5s"
}