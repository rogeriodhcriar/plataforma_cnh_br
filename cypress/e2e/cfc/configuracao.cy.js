import { validarAbrirEFecharModal } from '../../support/helpers/modalHelper';

describe('Configurações - CFC', () => {
  beforeEach(() => {
    cy.loginAs('cfc');
    cy.visit('/configuracoes');
    cy.contains('h1', 'Configurações', { timeout: 10000 }).should('be.visible');
  });

  it('deve acessar a página de configurações', () => {
    cy.url().should('include', '/configuracoes');
  });

  it('deve exibir informações de configurações', () => {
    cy.contains('h1', 'Configurações').should('be.visible');
  });

  it('deve abrir e fechar modal de Dados da Autoescola', () => {
    validarAbrirEFecharModal('Dados da Autoescola', 'modal-cfc-update');
  });

  it('deve abrir e fechar o modal de Local de Atuação', () => {
    validarAbrirEFecharModal('Local de Atuação', 'modal-locais-atuacao');
  });

  it('deve abrir e fechar o modal de Segurança', () => {
    validarAbrirEFecharModal('Segurança', 'modal-password-update');
  });

  it('deve abrir e fechar o modal de Excluir Conta', () => {
    validarAbrirEFecharModal('Excluir Conta', 'confirm-user-deletion');
  });
});