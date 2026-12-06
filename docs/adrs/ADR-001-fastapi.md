# ADR-001: Adoção do FastAPI para o Back-end do MVP

* **Status:** Aceito
* **Data:** Novembro/2026

## Contexto
O projeto exige entrega rápida de uma API REST documentada, validação rigorosa de dados acadêmicos (notas entre 0 e 10 e frequências entre 0 e 100%) e facilidade de execução de testes automatizados.

## Decisão
Utilizar **Python 3.11+ com FastAPI** e **Pydantic** para estruturar os endpoints e as regras de negócio do MVP.

## Consequências
* **Positivas:** Geração automática de documentação interativa (Swagger/OpenAPI), validação nativa de intervalos numéricos e alta compatibilidade com `pytest`.
* **Negativas:** Requer servidor ASGI (`uvicorn`) para execução em ambiente local ou produção.