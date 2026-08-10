Feature: Acesso por perfil

  Como usuário da plataforma
  Quero entrar com meu perfil
  Para acessar as páginas específicas do sistema

  Scenario Outline: Acessar páginas específicas por perfil
    Given que o usuário acessa a página de login
    When informa as credenciais do perfil "<perfil>"
    And solicita o acesso ao sistema
    Then deve visualizar a página inicial do perfil "<perfil>"
    And ao acessar a página de "<perfil>" "<pagina>" deve visualizar o conteúdo esperado

    Examples:
      | perfil    | pagina                  |
      | aluno     | configuracoes           |
      | aluno     | meus-creditos          |
      | aluno     | minhas-atividades      |
      | cfc       | configuracoes          |
      | cfc       | painel-da-autoescola   |
      | instrutor | configuracoes          |
      | instrutor | meu-calendario-pratico |
