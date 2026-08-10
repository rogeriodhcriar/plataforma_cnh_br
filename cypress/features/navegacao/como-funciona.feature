Feature: Navegação na home

  Como usuário da plataforma
  Quero navegar pelas páginas principais
  Para acessar o conteúdo institucional

  Scenario: Acessar a página Como funciona
    Given que o usuário acessa a home da plataforma
    When clica no link "Como funciona"
    Then deve visualizar a página "Como funciona"
