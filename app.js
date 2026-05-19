const fs = require('fs');

const orders = [
  { id: 1, regiao: 'Sudeste', produto: 'Notebook', valor: 3500 },
  { id: 2, regiao: 'Sul', produto: 'Mouse', valor: 90 },
  { id: 3, regiao: 'Sudeste', produto: 'Monitor', valor: 1200 },
  { id: 4, regiao: 'Nordeste', produto: 'Teclado', valor: 180 },
  { id: 5, regiao: 'Sudeste', produto: 'Notebook', valor: 3400 },
  { id: 6, regiao: 'Sul', produto: 'Monitor', valor: 1100 },
  { id: 7, regiao: 'Nordeste', produto: 'Mouse', valor: 85 },
  { id: 8, regiao: 'Centro-Oeste', produto: 'Cadeira', valor: 980 }
];

const total = orders.reduce((acc, cur) => acc + cur.valor, 0);

const porRegiao = Object.values(
  orders.reduce((acc, cur) => {
    acc[cur.regiao] = acc[cur.regiao] || {
      regiao: cur.regiao,
      pedidos: 0,
      faturamento: 0
    };

    acc[cur.regiao].pedidos += 1;
    acc[cur.regiao].faturamento += cur.valor;
    return acc;
  }, {})
);

const porProduto = Object.values(
  orders.reduce((acc, cur) => {
    acc[cur.produto] = acc[cur.produto] || {
      produto: cur.produto,
      faturamento: 0
    };

    acc[cur.produto].faturamento += cur.valor;
    return acc;
  }, {})
).sort((a, b) => b.faturamento - a.faturamento);

const report = {
  totalPedidos: orders.length,
  faturamentoTotal: total,
  ticketMedio: Number((total / orders.length).toFixed(2)),
  melhorProduto: porProduto[0],
  porRegiao,
  porProduto
};

fs.writeFileSync('insights.json', JSON.stringify(report, null, 2));
console.log('Arquivo insights.json gerado com sucesso.');
