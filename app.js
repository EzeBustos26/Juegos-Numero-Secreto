let numeroSecreto = 0 ;
let intentos = 0 ;
let listaNumerosSorteados = [] ;
let numeroMaximo = 10 ;

function verificaValor(){
    let numeroUsuario = parseInt(document.getElementById('verificar').value);
    console.log(intentos);

if (numeroUsuario == numeroSecreto){
        asignarTextoElemento('p',`Has Ganado!. Lo realizaste en ${intentos} ${(intentos == 1)? 'vez' : 'veces' }`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroUsuario > numeroSecreto){
            asignarTextoElemento('p',"El numero debe ser menor");
        }else{
            asignarTextoElemento('p',"El numero debe ser mayor");
        }
        intentos++
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    let valorCaja = document.querySelector('#verificar').value = "" ;
}

function asignarTextoElemento (elemento, texto){
 let html = document.querySelector(elemento);
 html.innerHTML = (texto);
 return;
}

function asignarNumeroSecreto(){
let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

if(listaNumerosSorteados == numeroMaximo){
asignarTextoElemento('p','Ya se sortearon todos los numeros posibles');
}else{
if (listaNumerosSorteados.includes(numeroGenerado)){
return asignarNumeroSecreto();
}else{
    listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
}
}
}

function datosDeEntrada(){
asignarTextoElemento('h1','juego del numero secreto');
asignarTextoElemento('p',`ingresar un numero del 1 al ${numeroMaximo}`);
numeroSecreto = asignarNumeroSecreto()
intentos = 1;
}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //indicar mensajes de intervalo de numeros
    //generar el numero aleatorio
    //reiniciar el numero de intentos
    datosDeEntrada();
    //deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

datosDeEntrada();

console.log(numeroSecreto);