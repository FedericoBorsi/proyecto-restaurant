const botones = document.querySelector("#botones")
const links = document.querySelector(".links")
    btnInicio = botones.children[0]
    btnPromos = links.children[0]
    btnMenu = links.children[1]
    btnHistoria = links.children[2]
    btnContacto = links.children[3]

const inicio = document.querySelector("#inicio")
const promos = document.querySelector("#promos")
const menu = document.querySelector("#menu")
const historia = document.querySelector("#historia")
const contacto = document.querySelector("#contacto")

promos.style.display = "none"
menu.style.display = "none"
historia.style.display = "none"
contacto.style.display = "none"

btnInicio.onclick = function(){
    inicio.style.display = "flex"
    promos.style.display = "none"
    menu.style.display = "none"
    historia.style.display = "none"
    contacto.style.display = "none"
}

btnPromos.onclick = function(){
    inicio.style.display = "none"
    promos.style.display = "flex"
    menu.style.display = "none"
    historia.style.display = "none"
    contacto.style.display = "none"
}

btnMenu.onclick = function(){
    inicio.style.display = "none"
    promos.style.display = "none"
    menu.style.display = "flex"
    historia.style.display = "none"
    contacto.style.display = "none"
}

btnHistoria.onclick = function(){
    inicio.style.display = "none"
    promos.style.display = "none"
    menu.style.display = "none"
    historia.style.display = "flex"
    contacto.style.display = "none"
}

btnContacto.onclick = function(){
    inicio.style.display = "none"
    promos.style.display = "none"
    menu.style.display = "none"
    historia.style.display = "none"
    contacto.style.display = "flex"
}

