function soma() {
    let a = 1;
    let b = 9;
    return a+b;
}

//Esse dá certo
console.log(soma());

//Esse dá errado pq as variaveis só existem dentro da função, tentar hamar elas por fora resulta em erro:
console.log(a);