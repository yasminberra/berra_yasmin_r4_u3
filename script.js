// Obtiene la pantalla de la calculadora

let pantalla = document.getElementById("pantalla");


// Agrega números a la pantalla

function agregarNumero(numero) {
    pantalla.value = pantalla.value + numero;
}


// Agrega una operación a la pantalla

function agregarOperacion(operacion) {
    pantalla.value = pantalla.value + operacion;
}


// Calcula el resultado

function calcularResultado() {
    pantalla.value = eval(pantalla.value);
}


// Limpia la pantalla

function limpiarPantalla() {
    pantalla.value = "";
}