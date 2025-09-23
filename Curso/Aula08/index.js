// Dados primitivos são: 
// String, Number, Boolean, Undefined, Null, Symbol 
const nome = 'Iago';
const nome1 = "Iago";
const nome2 = `Iago`;

const num1 = 10;
const num2 = 20.53;

let nomeAluno; // undefined = Não aponta para local nenhum na memória, não tem valor definido
let sobrenomeAluno = null; // Nulo - Não aponta para local nenhum na memória, valor definido

const boolean_aprovado = true; // Definido como valor verdadeiro
const boolean_reprovado = false; // Definido como valor falso

const a = [1, 2]; // Aloca um espaço na memória
const b = a; // Passa os dados para B mas aponta para o mesmo local na memória que A

console.log(a, b);