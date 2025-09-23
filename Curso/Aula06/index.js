const nome = 'Iago Vargas';
const sobrenome = 'Oliveira';
const idade = 22;
const peso = 82;
const altura = 1.76;

let imc;
imc = peso / (altura * altura);
let anoNascimento;
anoNascimento = 2025 - idade;

console.log(nome, sobrenome, 'tem', idade, 'anos, pesa', peso, 'kg');
console.log('tem', altura, 'de altura e seu IMC é de', imc);
console.log(nome, 'nasceu em', anoNascimento);
