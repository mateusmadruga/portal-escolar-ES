# ADR-002: Persistência Simulada em Memória e `localStorage` no MVP

* **Status:** Aceito
* **Data:** Dezembro/2026

## Contexto
O objetivo do MVP no Ciclo 2 é validar a jornada de ponta a ponta (interface acessível, autenticação por perfil e regras de negócio de cálculo de média e frequência), garantindo execução imediata sem dependências externas de banco de dados durante a apresentação.

## Decisão
Utilizar estruturas de dados tipadas em memória (Pydantic/Python no back-end e JSON/`localStorage` no front-end) baseadas no Modelo Conceitual ER documentado, postergando a conexão com um SGBD relacional para a próxima fase evolutiva.

## Consequências
* **Positivas:** Elimina falhas de configuração de ambiente durante a avaliação, acelera a execução da suíte de testes unitários (`pytest`) e permite demonstrar os fluxos de *Aluno* e *Professor* instantaneamente.
* **Negativas:** Os dados voltam ao estado inicial de demonstração sempre que o servidor é reiniciado ou o cache do navegador é limpo (registrado como evolução futura no Roteiro de Retomada).