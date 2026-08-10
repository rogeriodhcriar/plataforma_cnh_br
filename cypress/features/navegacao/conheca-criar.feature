Feature: Navegação na home

  Como usuário da plataforma
  Quero navegar pelas páginas principais
  Para acessar o conteúdo institucional

  Scenario: Acessar a página Conheça a Criar
    Given que o usuário acessa a home da plataforma
    When clica no link "Conheça a CRIAR"
    Then deve visualizar a página "Conheça a Criar"
