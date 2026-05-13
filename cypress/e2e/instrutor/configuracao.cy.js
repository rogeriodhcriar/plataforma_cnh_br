import { validarAbrirEFecharModal } from '../../support/helpers/modalHelper';

describe('Configurações - Instrutor', () => {
  beforeEach(() => {
    cy.loginAs('instrutor');
    cy.visit('/configuracoes');
    cy.contains('h1', 'Configurações', { timeout: 10000 }).should('be.visible');
  });

  it('deve acessar a página de configurações', () => {
    cy.url().should('include', '/configuracoes');
  });

  it('deve exibir informações de configurações', () => {
    cy.contains('h1', 'Configurações').should('be.visible');
  });

  it('deve abrir e fechar modal de Dados do Instrutor', () => {
    validarAbrirEFecharModal('Dados do Instrutor');
  });

  it('deve abrir e fechar o modal Meus CFCs', () => {
    validarAbrirEFecharModal('Meus CFCs');
  });

  it('deve abrir e fechar o modal Local de Atuação', () => {
    validarAbrirEFecharModal('Local de Atuação');
  });

  it('deve abrir e fechar o modal de Segurança', () => {
    validarAbrirEFecharModal('Segurança');
  });

  it('deve abrir e fechar o modal de Excluir Conta', () => {
    validarAbrirEFecharModal('Excluir Conta');
  });
});