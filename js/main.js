// Ejercicio 1: Suma del 1 al 100
//Escribe un programa en JavaScript que calcule la suma de todos los números enteros del 1 al 100. El resultado debe imprimirse en la consola.

function sumaNumeros () {
    let contador = 0
    for (let i = 1; i <= 100; i++){
        contador += i 
    }
    return contador;
}

//Comprobación
console.log (sumaNumeros())

//Ejercicio 2: Números pares del 1 al 50
//Escribe un programa que imprima en consola todos los números pares comprendidos entre 1 y 50 (inclusive). Recuerda que un número es par si el resto de dividirlo por 2 es 0.

function listaDePares () {
    const pares = [];
    for (let i = 0; i <= 50; i ++){
        if (i % 2 === 0) {
            pares.push(i);        
    }
}
        return pares;
}
const resultado = listaDePares (50);

//Comprobación
console.log (resultado)


//Ejercicio 3: Tabla de multiplicar
//Pide al usuario un número mediante prompt(). Luego, imprime su tabla de multiplicar del 1 al 10. Ejemplo de salida si el usuario ingresa 5:

//5 x 1 = 5  
//5 x 2 = 10  
//...  
//5 x 10 = 50


function multiplicarPorCinco () {
    let entrada = prompt ("Ingresa un número");
    let numero = Number (entrada);

    if (!isNaN (numero)) {
        let resultados = [];
        for (let i=1; i<=10; i++){
            resultados.push(numero * i);
        }
        return resultados;
    } else {
        return "No es un número válido"
    }
}

//Comprobación
console.log (multiplicarPorCinco ())

//Ejercicio 4: Cuenta regresiva
//Escribe un programa que imprima una cuenta regresiva desde 10 hasta 1. Cada número debe mostrarse en una línea diferente en la consola.

function cuentaRegresiva () {
    let continuar = true;
    while (continuar) {
        for (let i = 10; i >= 1; i--){
            console.log(i);
    }
        continuar = confirm ("¿Desea repetir?");
    console.log ("Conteo finalizado");
}
}
cuentaRegresiva();

//Ejercicio 5: Factorial de un número
//Pide al usuario un número mediante prompt() y calcula su factorial. El factorial de un número entero positivo n (n!) es el producto de todos los enteros positivos desde 1 hasta n.

//Ejemplo:

//5! = 5 x 4 x 3 x 2 x 1 = 120

function factorialNumero () {
    let entrada = prompt("Ingrese un número para calcular factorial");
    let numero = Number(entrada);

    if (isNaN(numero)|| numero < 0) {
        return "Ingresa un número positivo."
    }
    let acumulador = 1;
    for (let i = 1; i <= numero; i++) {
        acumulador *=i;
    }
    return `El factorial de ${numero} es ${acumulador}`; 
}
console.log(factorialNumero());
