let salarioBruto, adicionalNoturno, horasExtras, descontos, salarioLiquido;

const leia = require('readline-sync');

salarioBruto = leia.questionFloat("\nDigite o Salario Bruto: ")
adicionalNoturno = leia.questionFloat("\nDigite o Adicional Noturno: ")
horasExtras = leia.questionFloat("\nDigite as Horas Extras: ")
descontos = leia.questionFloat("\nDigite os Descontos: ")

salarioLiquido = (salarioBruto + adicionalNoturno + (horasExtras * 5) - descontos)
console.log("\nSeu Salario Liquido: " + salarioLiquido);