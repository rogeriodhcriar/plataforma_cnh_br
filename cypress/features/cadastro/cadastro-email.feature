Feature: Cadastro por e-mail

  Como usuário da plataforma
  Quero criar uma conta por e-mail
  Para acessar o sistema

  Scenario Outline: Cadastrar usuários com sucesso "<perfil>"
    Given que o usuário acessa a página de cadastro do tipo "<tipo>"
    When escolhe o tipo de cadastro "<tipoCadastro>"
    And preenche os dados do "<perfil>"
    And envia o formulário de cadastro
    Then deve concluir o cadastro com sucesso

    Examples:
      | tipo        | tipoCadastro | perfil    |
      | aluno       | Aluno        | aluno     |
      | instrutor   | Instrutor    | instrutor |
      | cfc         | CFC          | cfc       |
