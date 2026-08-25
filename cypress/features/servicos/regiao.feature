Feature: Seleção de região

  Como usuário da plataforma
  Quero selecionar meu estado e cidade
  Para acessar os serviços disponíveis na minha região

  Scenario Outline: Selecionar região no estado <estado>
    Given que o usuário acessa a plataforma sem autenticação
    When acessa o menu "Serviços"
    And seleciona o estado "<estado>"
    And seleciona a primeira cidade disponível
    And confirma a seleção da região
    Then a região "<estado>" deve estar selecionada

    Examples:
      | estado |
      | AC     |
      | AL     |
      | AP     |
      | AM     |
      | BA     |
      | CE     |
      | DF     |
      | ES     |
      | GO     |
      | MA     |
      | MT     |
      | MS     |
      | MG     |
      | PA     |
      | PB     |
      | PR     |
      | PE     |
      | PI     |
      | RJ     |
      | RN     |
      | RS     |
      | RO     |
      | RR     |
      | SC     |
      | SP     |
      | SE     |
      | TO     |