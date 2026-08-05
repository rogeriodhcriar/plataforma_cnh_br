Feature: Login do aluno

  Scenario: Aluno realiza login com sucesso
    Given que possuo um aluno cadastrado
    When realizo login na plataforma
    Then devo acessar a área do aluno