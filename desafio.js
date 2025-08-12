function hola() {
    return console.log('Hola mundo');
}
hola();

function holaNombre(nombre) {
    return console.log(`hola, ${nombre}`);
}

holaNombre('Luis');

function doble(numero) {
    return console.log(`El doble de ${numero} es ${numero * 2}`);
}

doble(2);

function promedio(num1, num2, num3) {
    return console.log(`El promedio de ${num1}, ${num2}, ${num3} es:
         ${(num1 + num2 + num3) / 3}`);
    
}

promedio(7, 10, 9);

function mayor(a, b) {
    //return a > b ? a : b;
    if (a > b) {
        return console.log(a);
        
    } else if(b > a) {
        return console.log(b);
        
    } else{
        return console.log('iguales');
    }
}

mayor(7, 9);
mayor(10, 5);
mayor(2, 2);

function cuadrado(numero) {
    return console.log(numero * numero);
}

cuadrado(8);