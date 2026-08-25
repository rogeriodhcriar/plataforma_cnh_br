# Correções de execução

Projeto: Plataforma CNH do Brasil

## Correções aplicadas

1. Removidos comandos `cy.contains()` que estavam no nível superior de `cypress/step_definitions/servicos/consulta-precos.steps.js`.
   Eles eram executados durante o carregamento dos steps e causavam:
   `Cannot call cy.contains() outside a running test`.

2. Adicionada a implementação dos steps usados por `consulta-precos.feature`:
   - acesso ao menu de serviços;
   - confirmação da região;
   - acesso a Primeira Habilitação;
   - acesso ao Curso Teórico EAD Complementar;
   - acesso ao produto;
   - validação de preço;
   - registro do preço no log.

3. Implementado `ServicosPage.js` para suportar esses steps.

4. Ajustada a normalização da rota em `navigationHelper.js`.

## Validações realizadas

- Todos os arquivos `.js` passaram em `node --check`.
- `package.json`, `package-lock.json` e `.cypress-cucumber-preprocessorrc.json` são JSON válidos.
- Não foram encontrados comandos Cypress fora de steps/funções nos arquivos de step definitions após a correção.

## Observação de ambiente

O `package-lock.json` resolve `@cucumber/cucumber` para a versão 13.2.1, cujo campo `engines` declara suporte a Node 22, 24 ou >=26. O Node 25 não está declarado como suportado.

Para executar a suíte localmente, use Node 22 ou 24 com este lockfile. Nenhuma versão de dependência foi alterada nesta rodada, conforme o objetivo de apenas estabilizar a execução atual.

O arquivo `.env` não foi incluído no pacote corrigido. As credenciais devem permanecer somente no ambiente local.
