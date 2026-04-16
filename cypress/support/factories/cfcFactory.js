import { gerarCNPJ } from './cnpjFactory';

export function gerarCFC() {
  const timestamp = Date.now();

  return {
    cnpj: gerarCNPJ(),
    razaoSocial: `Centro de Formação ${timestamp}`,
    nomeFantasia: `CFC Teste ${timestamp}`,
    nomeResponsavel: `Responsável ${timestamp}`,
    cep: '60712-111',
    endereco: 'Rua São Jorge',
    numero: '848',
    bairro: 'Jardim Cearense',
    municipio: 'Fortaleza',
    uf: 'CE',
    email: `cfc_${timestamp}@mail.com`,
    senha: '1q2w3e$R'
  };
}