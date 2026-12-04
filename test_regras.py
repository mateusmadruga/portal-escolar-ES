"""
Suíte de Testes Unitários — Colégio Horizonte (pytest)
Valida todos os cenários comuns, casos de borda e entradas inválidas
para execução local e em pipelines de CI (GitHub Actions).
"""

import pytest
from regras_academicas import calcular_media, avaliar_situacao, avaliar_estudante


# =============================================================================
# TESTES DE CÁLCULO DE MÉDIA
# =============================================================================
@pytest.mark.parametrize(
    "nota1, nota2, esperado",
    [
        (10.0, 10.0, 10.0),
        (0.0, 0.0, 0.0),
        (7.0, 7.0, 7.0),
        (6.8, 7.0, 6.9),
        (5.0, 5.0, 5.0),
        (4.8, 5.0, 4.9),
        (8.5, 7.5, 8.0),
    ],
)
def test_calcular_media_valores_validos(nota1, nota2, esperado):
    assert calcular_media(nota1, nota2) == esperado


@pytest.mark.parametrize(
    "nota1, nota2",
    [
        (-0.1, 7.0),
        (7.0, 10.1),
        (-5.0, 12.0),
    ],
)
def test_calcular_media_rejeita_valores_invalidos(nota1, nota2):
    with pytest.raises(ValueError):
        calcular_media(nota1, nota2)


# =============================================================================
# TESTES DOS CASOS DE BORDA DE APROVAÇÃO E FREQUÊNCIA
# =============================================================================
@pytest.mark.parametrize(
    "media, frequencia, esperado",
    [
        # Fronteira de Aprovação (7.0 vs 6.9)
        (7.0, 75, "Aprovado"),
        (7.0, 100, "Aprovado"),
        (6.9, 75, "Recuperação"),
        (6.9, 100, "Recuperação"),
        # Fronteira de Recuperação (5.0 vs 4.9)
        (5.0, 75, "Recuperação"),
        (5.0, 90, "Recuperação"),
        (4.9, 75, "Reprovado por Nota"),
        (4.9, 100, "Reprovado por Nota"),
        (0.0, 100, "Reprovado por Nota"),
        # Fronteira de Frequência (74% sempre reprova por falta, mesmo com nota 10)
        (10.0, 74, "Reprovado por Falta"),
        (7.0, 74, "Reprovado por Falta"),
        (5.0, 74, "Reprovado por Falta"),
        (3.0, 74, "Reprovado por Falta"),
        (8.0, 0, "Reprovado por Falta"),
    ],
)
def test_avaliar_situacao_casos_de_borda(media, frequencia, esperado):
    assert avaliar_situacao(media, frequencia) == esperado


@pytest.mark.parametrize(
    "media, frequencia",
    [
        (-1.0, 80),
        (10.5, 80),
        (7.0, -1),
        (7.0, 101),
    ],
)
def test_avaliar_situacao_rejeita_entradas_invalidas(media, frequencia):
    with pytest.raises(ValueError):
        avaliar_situacao(media, frequencia)


# =============================================================================
# TESTE INTEGRADO DA FUNÇÃO DE AVALIAÇÃO COMPLETA
# =============================================================================
def test_avaliar_estudante_fluxo_completo():
    resultado = avaliar_estudante(nota1=6.8, nota2=7.0, frequencia=80)
    assert resultado["media"] == 6.9
    assert resultado["situacao"] == "Recuperação"