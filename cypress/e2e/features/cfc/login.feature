Feature: Login do cfc

  Scenario: CFC realiza login com sucesso
    Given que possuo um CFC cadastrado
    When realizo login na plataforma
    Then devo acessar a área do CFC