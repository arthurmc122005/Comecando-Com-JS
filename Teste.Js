console.log("Teste")

// Questão 1 //

let numero = Number(prompt("Digite um número ai pfvrrrr:"));
if (numero > 0) { console.log("O número é positivo amg ele é muito feliz.")
    
} else if (numero < 0) {console.log("O número é negativo com energia pesada sobrando")
    
} else { console.log("O numero é zero");
    
}

// Questão 2 //
let idade = prompt("Digite sua idade meu mano(a)");
idade = Number(idade); 

if (idade >= 18) {
    alert("Você é maior de idade yeeii");
}

console.log(idade);


 //  Questão 3 //

 let numeroParOuImpar = Number(prompt("Digite um número:"));

if (numeroParOuImpar % 2 === 0) {
    console.log("O número é par.");
} else {
    console.log("O número é ímpar.");
}



 // Questão 4 //
 let númeroParaComparacao1 = Number(prompt("Sei que é cansativo mas digita um número dnv ae na moral?:"));
let númeroParaComparacao2 = Number(prompt("Digite qualquer número de novo para comparar se é maior ou iguais"));

if (númeroParaComparacao1 > númeroParaComparacao2) {
    console.log("O primeiro número é maior do que o outro");
} else if (númeroParaComparacao2 > númeroParaComparacao1) {
    console.log("O segundo número é maior que o outro amg");
} else {
    console.log("Os dois números são iguais :O.");
}



 // Questão 5 //

 let nota = Number(prompt("Digite sua nota meu camarada de 0 a 10"));

if (nota >= 8) {
  console.log("Nota alta. Parabéns!");
} else if (nota >= 5) {
  console.log("Nota média");
} else if (nota >= 0) {
  console.log("Nota baixa. Sai da sala!");
}


  //Questão 6 //
  let peso = Number(prompt("Digite seu peso em kg pfv:"));
let altura = Number(prompt("Digite sua altura em metros com os centímetros também"));

let imc = peso / (altura * altura);

if (imc < 18.5) {
  console.log(`Abaixo do peso. IMC = ${imc.toFixed(1)}`);
} else if (imc >= 18.5 && imc <= 24.9) {
  console.log(`Peso normal. IMC = ${imc.toFixed(1)}`);
} else {
  console.log(`Acima do peso. IMC = ${imc.toFixed(1)}`);
}




  //Questão 7 //
  let calculadora1 = Number(prompt("Digite um número qualquer para calculadora:"));
let calculadora2 = Number(prompt("Digite o segundo número que deseja:"));
let operador = prompt("Escolha um operador aritmético: +, -, *, /");

switch (operador) {
    case "+":
        let resultado = calculadora1 + calculadora2;
        console.log("Você selecionou a adição!");
        console.log("Resultado:", resultado);
        break;
    case "-":
        console.log("Você selecionou a subtração!");
        console.log("Resultado:", calculadora1 - calculadora2);
        break;
    case "*":
        console.log("Você selecionou a multiplicação!");
        console.log("Resultado:", calculadora1 * calculadora2);
        break;
    case "/":
        console.log("Você selecionou a divisão!");
        console.log("Resultado:", calculadora1 / calculadora2);
        break;
    default:
        console.log("Operação inválida, friend!");
}


 // Questão 8 // 


 let numeroDiaDaSemana = Number(prompt("Digite um número entre 1 e 7"));

switch (numeroDiaDaSemana) {
    case 1:
        console.log("Domingo");
        break;
    case 2:
        console.log("Segunda-feira");
        break;
    case 3:
        console.log("Terça-feira");
        break;
    case 4:
        console.log("Quarta-feira");
        break;
    case 5:
        console.log("Quinta-feira");
        break;
    case 6:
        console.log("Sexta-feira");
        break;
    case 7:
        console.log("Sábado");
        break;
    default:
        console.log("Você não digitou certo! Coloque um número entre 1 e 7.");
}


 // Questão 9 //
 let numeromultiplo1 = Number(prompt("Digite um número para saber se ele é múltiplo de outro"));
let numeromultiplo2 = Number(prompt("Digite outro número para testar agora"));

if (numeromultiplo1 % numeromultiplo2 === 0) {
    console.log("O primeiro número é múltiplo do segundo.");
} else {
    console.log("O primeiro número NÃO é múltiplo do segundo.");
}


 //Questão 10 //
 let emailEsperado = "DenisNevesWolverineDaLombra";
let senhacorreta = "voupassaroCoelhodeano";

let emailDigitado = prompt(`Digite seu email:`);
let senhaDigitada = prompt(`Digite sua senha:`);

if (emailDigitado === emailEsperado && senhaDigitada === senhacorreta) {
    console.log("Bem-vindo ó mestre");
} else {
    console.log("Email ou senha incorretos, fiote");
}


