Feature: Consulta de preços por estado

  Como usuário da plataforma
  Quero consultar os produtos da primeira habilitação
  Para verificar os preços disponíveis em cada estado

  Scenario Outline: Consultar preços dos produtos no estado <estado>
    Given que o usuário acessa a plataforma sem autenticação
    When acessa o menu "Serviços"
    And seleciona o estado "<estado>"
    And seleciona a primeira cidade disponível
    And confirma a seleção da região
    And acessa "Primeira Habilitação"
    And acessa "Curso Teórico EAD Complementar"
    And acessa o produto "CNH do Brasil Teórico"
    Then deve visualizar o preço do produto
    And deve registrar os preços do estado "<estado>"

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