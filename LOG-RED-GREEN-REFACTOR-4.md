# LOG-RED-GREEN-REFACTOR-4 — verificação de senha segura

## RED (commit `57b6017`)

```
● AuthService › e-mail inexistente também compara com um hash de custo 12
● UsersService › grava o hash com custo 12 no cadastro e na troca de senha
● Autenticação (e2e) › cadastro com senha acima de 72 bytes é recusado
● Autenticação (e2e) › login com senha de 72 bytes mais um sufixo é recusado
● Usuários (e2e) › trocar a senha por uma acima de 72 bytes é recusado
Tests:       5 failed, 40 passed, 45 total
```

## GREEN

Custo 12, hash fictício no login de e-mail inexistente e `@IsByteLength(0, 72)` nos DTOs.

```
Tests:       45 passed, 45 total
Statements   : 100% ( 121/121 )
Branches     : 80.88% ( 55/68 )
Functions    : 100% ( 33/33 )
Lines        : 100% ( 102/102 )
```

`npm run verify`: lint, typecheck, build e test:cov passam; `npm run audit` falha
(`cross-spawn` crítica, `js-yaml` alta; o lockfile não mudou neste PR).
