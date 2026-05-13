import { validarAbrirEFecharModal } from '../../support/helpers/modalHelper';

describe('Configurações - Aluno', () => {
  beforeEach(() => {
    cy.loginAs('aluno');
    cy.visit('/configuracoes');
    cy.contains('h1', 'Configurações', { timeout: 10000 }).should('be.visible');
  });

  it('deve acessar a página de configurações', () => {
    cy.url().should('include', '/configuracoes');
  });

  it('deve exibir informações de configurações', () => {
    cy.contains('h1', 'Configurações').should('be.visible');
  });

  it('deve abrir e fechar modal de Informações do Perfil', () => {
    validarAbrirEFecharModal('Informações do Perfil', 'modal-profile-update');
  });

  it('deve abrir e fechar modal de Segurança', () => {
    validarAbrirEFecharModal('Segurança', 'modal-password-update');
  });

  it('deve abrir e fechar modal de Excluir Conta', () => {
    validarAbrirEFecharModal('Excluir Conta', 'confirm-user-deletion');
  });
});