let bucleHTML= document.getElementById("bucle")
let botonHTML = document.getElementById("Detener")
let ContadorTiempoHTML = document.getElementById("ContadorTiempo")
let marcasRoundHTML = document.getElementById("marcasRounds")
let marcasTopHTML = document.getElementById("marcasTop")
let BotonInicioHTML = document.getElementById("BotonInicio")

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1) ) + min;
}





function colorRandom(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`
}


setInterval(() => {
    document.body.style.background = colorRandom()
}, 50);



let contadorSegundos = 0;
let segundos = 5 ;
let Delay = 0
let Comienzo = 0

let marcas = {
    rounds: [],
    mejores:[]
}


botonHTML.hidden =  true


let TomaDeTiempo = ()=>{
    let TiempoEmpleado = Date.now() - Comienzo
    bucleHTML.innerHTML = `<p>Has tardado ${TiempoEmpleado} ms</p>`
    marcas.rounds.push(TiempoEmpleado)
    AgregarMarcaEnOrden(marcas.mejores,TiempoEmpleado)
    renderMarcas(marcas)
    CuentaRegresiva()
    botonHTML.removeEventListener('click',TomaDeTiempo)
}






function IniciarJuego(){
    ContadorTiempoHTML.innerHTML = `<p></p>`
    Delay = Math.random()*3000 + 1000
    bucleHTML.innerHTML = `<p>Inicio...</p>`
    setTimeout(()=> {
        Comienzo = Date.now()
        bucleHTML.innerHTML = `<p>Ahora</p>`
        let numeroRandom1 = random(10,1000)
        let numeroRandom2 = random(10,500)
        botonHTML.style.marginLeft = `${numeroRandom1}px`
        botonHTML.style.marginTop = `${numeroRandom2}px`
        botonHTML.hidden = false
        botonHTML.addEventListener('click',TomaDeTiempo)
    },Delay)
    segundos = 5
}

function CuentaRegresiva(){
    botonHTML.hidden = true
    contadorSegundos = setInterval(()=>{
        if(segundos==0){
            clearInterval(contadorSegundos)
            IniciarJuego()
        }else{
            segundos = segundos==0 ? 5: segundos-1
            ContadorTiempoHTML.innerHTML = `<p>Juego inicia en ${segundos} segundos</p>`
        }},1000)
}      






function AgregarMarcaEnOrden(arr,marca){
    if (arr.length ==0){
        arr.push(marca)
        return
    }
    let i = 0 ;
    while(i < arr.length && arr[i]<marca)
        i++
    arr.splice(i,0,marca);
}




function renderMarcas(marcas){
    marcasRoundHTML.innerHTML = ``
    marcasTopHTML.innerHTML = ``
    marcas.rounds.forEach((marca,i) => {
        marcasRoundHTML.innerHTML += `<p>Round ${i+1}: ${marca}<p>`
        marcasTopHTML.innerHTML += `<p>Top ${i+1}: ${marcas.mejores[i]}<p>`
    });
}



console.log('hay que hacerle caso al maestro tabarez')

