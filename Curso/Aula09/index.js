// Operadores Aritméticos
// + Adição
// - Subtração
// * Multiplicação
// / Divisão
// ** Potenciação
// % Resto da divisão

/*
Ordem de precedência
1° () - Parênteses
2° ** - Potenciação
3° * / % - Multiplicação, Divisão e Resto da divisão 
4° + - Adição e Subtração
*/
const num1 = 5;
const num2 = 10;
console.log(num1 + num2); // Executa a operação de adição

const num_1 = '5';
const num_2 = 10;
console.log(num_1 + num_2); // Concatena os valores! Não soma

let contador = 1;
contador++;
console.log(contador);

let contador2 = 10;
contador2--;
console.log(contador2);
console.log(contador2--); // Mostra o valor e apos decremeta
console.log(contador2);
console.log(--contador2); // Decrementa e depois mostra o valor