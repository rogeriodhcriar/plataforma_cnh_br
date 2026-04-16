function calcularDigito(cnpjParcial, pesos) {
  const soma = cnpjParcial
    .split('')
    .reduce((acc, num, index) => acc + Number(num) * pesos[index], 0);

  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

export function gerarCNPJ() {
  const raiz = Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join('');
  const ordem = '0001';
  const base = `${raiz}${ordem}`;

  const pesosPrimeiro = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const primeiroDigito = calcularDigito(base, pesosPrimeiro);

  const baseComPrimeiro = `${base}${primeiroDigito}`;
  const pesosSegundo = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const segundoDigito = calcularDigito(baseComPrimeiro, pesosSegundo);

  return `${base}${primeiroDigito}${segundoDigito}`;
}