Feature: Login do instrutor

  Scenario: Instrutor realiza login com sucesso
    Given que possuo um Instrutor cadastrado
    When realizo login na plataforma
    Then devo acessar a área do Instrutor