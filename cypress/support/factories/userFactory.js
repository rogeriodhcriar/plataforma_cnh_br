import { gerarDataMaiorDe18Anos } from './dateFactory';

export function gerarUsuario(tipo = 'aluno') {
  const timestamp = Date.now();

  return {
    tipo,
    nome: `${tipo}_${timestamp}`,
    email: `${tipo}_${timestamp}@mail.com`,
    senha: '1q2w3e$R',
    dataNascimento: gerarDataMaiorDe18Anos()
  };
}