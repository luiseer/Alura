function calcularImc(peso, altura) {
    let imc = 0;
    imc = peso / (altura * altura);
    return console.log(Math.floor(imc));
}

calcularImc(70, 1.75)

function valorFactorial(numeroFactorial) {
    for (let numero = numeroFactorial - 1; numero > 0; numero--) {
        numeroFactorial = numeroFactorial * numero;
    }
    return numeroFactorial;
}

console.log(valorFactorial(5));

function pesoADolar(peso) {
    let dolar = 18.58;
    let pesos = peso * dolar;
    return console.log(pesos);
}

pesoADolar(4);

function rectanguloArePerimetro(base, altura) {
    let area = 0;
    let permetro = 0;
    area = base * altura;
    permetro = 2 * (base + altura);
    return console.log(`El área del rectangulo es ${area} y perimetro es ${permetro}`);
}

rectanguloArePerimetro(7, 9);

function circuloAreaPerimetro(radio) {
    const pi = 3.14;
    let area = pi * radio ** 2;
    let perimetro = 2 * pi * radio;
    console.log(`El perímetro es ${perimetro} y el área es ${area}`);
}

circuloAreaPerimetro(3);

function tablaDeMultiplicar(numeroAMultiplicar) {
    let resultado = 0;
    for (let numero = 1; numero <= 10; numero++) {
        resultado = numero * numeroAMultiplicar;
        console.log(resultado);
    }
}

tablaDeMultiplicar(2);
