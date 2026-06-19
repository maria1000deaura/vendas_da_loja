const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

let total = 0, maior = 0, menor = Infinity;
let mesMaior = 0, mesMenor = 0;

console.log("Digite o valor vendido em cada mês:\n");

let mes = 1;

function perguntarVenda() {
  readline.question(`Mês ${mes}: R$ `, (venda) => {
    venda = Number(venda);
    total += venda;

    if (venda > maior) { maior = venda; mesMaior = mes; }
    if (venda < menor) { menor = venda; mesMenor = mes; }

    mes++;
    if (mes <= 12) {
      perguntarVenda();
    } else {
      console.log("\n=== RESULTADOS ===");
      console.log(`Total vendido no ano: R$ ${total}`);
      console.log(`Média mensal: R$ ${(total/12).toFixed(2)}`);
      console.log(`Maior venda: Mês ${mesMaior} (R$ ${maior})`);
      console.log(`Menor venda: Mês ${mesMenor} (R$ ${menor})`);
      readline.close();
    }
  });
}

perguntarVenda();