//1) Crie um programa que leia a idade de 8 pessoas e guarde-as em um vetor. No final, mostre: Qual é a média de idade das pessoas cadastradas. 
//2) Crie um programa que leia a idade de 7 pessoas e guarde-as em um vetor. No final, mostre: Em quais posições temos pessoas com mais de 25 anos. 
//3) Escreva um programa que leia 15 números e guarde-os em um vetor. No final, mostre o vetor inteiro na tela e em seguida mostre em que posições foram digitados valores que são múltiplos de 10. 

const numeros = [];

for (let i = 0; i < 15; i++) {
    let numero = prompt(`Digite o ${i + 1}º número:`);
    numeros[i] = numero;
}   
let vetorCompleto = "";
for (let i = 0; i < 15; i++) {
    vetorCompleto += `${numeros[i]} `;
}
let posicoes = "";
for (let i = 0; i < 15; i++) {
    if (parseInt(numeros[i]) % 10 === 0) { 
        posicoes += `${i} `;
    }
}
alert(`O vetor completo é: ${vetorCompleto}`);
alert(`As posições onde foram digitados valores que são múltiplos de 10 são: ${posicoes}`);
