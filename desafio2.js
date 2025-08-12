let listaGenerica = [];
let listaLenguajesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];
let listaNumeros = 0;
listaLenguajesDeProgramacion.push('Java', 'Ruby', 'GoLang');

function verArreglo(arreglo) {
    arreglo.forEach(lenguaje => {
        return console.log(lenguaje);
    });
}

verArreglo(listaLenguajesDeProgramacion);

function arregloReves(arreglo) {
    let reves = arreglo.reverse()
    reves.forEach(lenjuage => {
        return console.log(lenjuage);
    })
}

arregloReves(listaLenguajesDeProgramacion);

function promedioNumeros(numeros) {
    let sum = 0;
    for (let i = 0; i < numeros.length; i++) {
        sum += numeros[i]
    }
    return console.log(sum / numeros.length);
}

calificaciones = [10, 9, 8, 6, 7];

promedioNumeros(calificaciones);

function numeroGrandePequeno(arreglo) {
    let min = arreglo[0];
    let max = arreglo[0];

    for (let i = 0; i < arreglo.length; i++) {
        let elemento = arreglo[i];
        if (elemento < min) { min = elemento }
        if (elemento > max) { max = elemento }
    }
    console.log(`El número mínimo es ${min} y el máximo es ${max}`);
}

numerosGrandesPequenos = [100, 36, 4, 37, 9, 8]

numeroGrandePequeno(numerosGrandesPequenos);

function sumarArreglo(arreglo) {
    let suma = arreglo.reduce((acumulador, numero) => acumulador + numero);
    return console.log(suma);
}

arrSum = [5,4,3,2,1];

sumarArreglo(arrSum);

function encontrarIndiceElemento(lista, elemento) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === elemento) {
      return console.log(i);
      ; // Retorna el índice del elemento encontrado
    }
  }
  return console.log(-1);
  ; // Retorna -1 si el elemento no se encuentra en la lista
}

arr = [3,4,5,6,'gato']

encontrarIndiceElemento(arr, 1);

function sumarListas(lista1, lista2) {
    return lista1.map((num, index) => num + lista2[index]);
}

const lista1 = [1, 2, 3];
const lista2 = [4, 5, 6];
const resultado = sumarListas(lista1, lista2);
console.log(resultado);  


function cuadradoLista(lista) {
    return lista.map(num => num ** 2);
}

const lista = [2, 3, 4];
const resultado1 = cuadradoLista(lista);
console.log(resultado1);  
