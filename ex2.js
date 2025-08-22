let nota1, nota2, nota3, nota4, mediaFinal;

const leia = require('readline-sync');

nota1 = leia.questionFloat("\nDigite a nota 1: ")
nota2 = leia.questionFloat("\nDigite a nota 2: ")
nota3 = leia.questionFloat("\nDigite a nota 3: ")
nota4 = leia.questionFloat("\nDigite a nota 4: ")

mediaFinal = ((nota1 + nota2 + nota3 + nota4) / 4)
console.log("\nSua media final e: " + mediaFinal);
