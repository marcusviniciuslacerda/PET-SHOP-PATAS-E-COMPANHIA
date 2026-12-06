// preço final = preço - preço * desconto / 100
function calcularPrecoFinal(preco, desconto) {
  return preco - preco * desconto / 100;
}

// deixa o valor em reais, tipo R$ 1.234,50
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
