export function gerarDataMaiorDe18Anos() {
  const hoje = new Date();
  const anoMinimo = hoje.getFullYear() - 18;
  const data = new Date(anoMinimo, hoje.getMonth(), hoje.getDate());

  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();

  return `${ano}-${mes}-${dia}`;
}
