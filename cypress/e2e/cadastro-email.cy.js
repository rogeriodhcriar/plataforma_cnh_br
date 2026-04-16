import CadastroPage from '../pages/CadastroPage';
import { gerarUsuario } from '../support/factories/userFactory';
import { gerarCFC } from '../support/factories/cfcFactory';

describe('Cadastro por e-mail', () => {
  const ambiente = Cypress.env('ambiente') || 'dev';

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it('deve cadastrar um aluno com sucesso', () => {
    const usuario = gerarUsuario('aluno');

    CadastroPage.visit('aluno');
    CadastroPage.selecionarTipoCadastro('Aluno');
    CadastroPage.preencherAluno(usuario);
    CadastroPage.submit('Aluno');
    CadastroPage.validarCadastroSucesso();

    cy.task('saveUser', {
      ambiente,
      tipo: 'aluno',
      usuario
    });
  });

  it('deve cadastrar um instrutor com sucesso', () => {
    const usuario = gerarUsuario('instrutor');

    CadastroPage.visit('aluno');
    CadastroPage.selecionarTipoCadastro('Instrutor');
    CadastroPage.preencherInstrutor(usuario);
    CadastroPage.submit('Instrutor');
    CadastroPage.validarCadastroSucesso();

    cy.task('saveUser', {
      ambiente,
      tipo: 'instrutor',
      usuario
    });
  });

  it('deve cadastrar um CFC com sucesso', () => {
    const cfc = gerarCFC();

    CadastroPage.visit('cfc');
    CadastroPage.selecionarTipoCadastro('CFC');
    CadastroPage.preencherCFC(cfc);
    CadastroPage.submit('CFC');
    CadastroPage.validarCadastroSucesso();

    cy.task('saveUser', {
      ambiente,
      tipo: 'cfc',
      usuario: cfc
    });
  });
});