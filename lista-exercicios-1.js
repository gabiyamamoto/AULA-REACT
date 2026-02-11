/* 📝 Parte 1: Converta para Arrow Function Simplificada

1. Dobrar um número

function dobrar(n) {
    return n * 2;
}
*/

const dobrar = n => n * 2;
console.log(dobrar(6));

/* 2. Criar uma saudação

function saudar(nome) {
    return "Olá, " + nome + "!";
}
*/

const saudar = nome => "Olá, " + nome + "!";
console.log(saudar("gabriela"));

/* 3. Somar dois valores

function somar(a, b) {
    return a + b;
}
*/

const somar = (a, b) => a + b;
console.log(somar(10, 15));

/* 4. Verificar se é par

function ehPar(n) {
    return n % 2 === 0;
}
*/

const ehPar = n => n % 2 === 0;
console.log(ehPar(8));

/*5. Converter Celsius para Fahrenheit

function converter(celsius) {
    return (celsius * 9/5) + 32;
}
*/

const converter = celcius => (celcius * 9/5) + 32;
console.log(converter(30));


//🚀 Parte 2: Crie a sua Arrow Function

// 6. Multiplicar por 10
const multiDez = numero => numero * 10;
console.log(multiDez(2));

// 7. Calcular Idade em Dias
const idadeEmDias = idade => idade * 365 + "dias";
console.log(idadeEmDias(17));

// 8. Converter para Maiúsculo
const gritar = texto => {
    return texto.toUpperCase();
}
console.log(gritar("juliaa"));

// 9. Desconto de 5%
const aplicarDesconto = produto => produto * 0.05;
console.log(aplicarDesconto(120));

// 10. Subtração Simples
const subtrair = (numero1, numero2) => numero1 - numero2;
console.log(subtrair(30, 10));