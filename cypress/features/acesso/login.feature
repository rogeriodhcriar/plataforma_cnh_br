Feature: Login

  Como usuário da plataforma
  Quero realizar minha autenticação
  Para acessar o sistema

  Scenario Outline: Login com sucesso - <descricao>

    Given que o usuário acessa a página de login
    When informa as credenciais do perfil "<perfil>"
    And solicita o acesso ao sistema
    Then deve visualizar a página inicial do perfil "<perfil>"

    Examples:
  | descricao | perfil     |
  | Aluno     | aluno      |
  | Instrutor | instrutor  |
  | CFC       | cfc        |