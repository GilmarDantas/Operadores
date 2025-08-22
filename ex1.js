const leia = require('readline-sync');

salario = leia.questionFloat("\nDigite o salario: ")
console.log("Salario: " + salario);

abono = leia.questionFloat("\nDigite o abono: ")
console.log("Abono: " + abono);

novoSalario = salario + abono;
console.log("Novo Salario: " + novoSalario);