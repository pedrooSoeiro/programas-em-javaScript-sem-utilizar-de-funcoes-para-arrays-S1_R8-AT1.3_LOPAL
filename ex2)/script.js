//1) Crie um programa que leia a idade de 8 pessoas e guarde-as em um vetor. No final, mostre: Qual é a média de idade das pessoas cadastradas. 
//2) Crie um programa que leia a idade de 7 pessoas e guarde-as em um vetor. No final, mostre: Em quais posições temos pessoas com mais de 25 anos. 
//3) Escreva um programa que leia 15 números e guarde-os em um vetor. No final, mostre o vetor inteiro na tela e em seguida mostre em que posições foram digitados valores que são múltiplos de 10. 

const idades = [];
let resultadoFinal = 0; 

for (let i = 0; i < 7; i++) {
    let idade = prompt(`Digite a ${i + 1}º idade:`);
    idades[i] = idade;
}
let posicoes = "";
for (let i = 0; i < 7; i++) {
    if (parseInt(idades[i]) > 25) { 
        posicoes += `${i} `;
    }
}
alert(`As posições onde temos pessoas com mais de 25 anos são: ${posicoes}`);

