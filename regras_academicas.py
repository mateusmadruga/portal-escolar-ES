"""
Módulo de Regras Acadêmicas — Colégio Horizonte
Contém funções puras (sem banco de dados) para cálculo de média final
e avaliação de aprovação, projetadas para fácil testabilidade unitária.
"""


def calcular_media(nota1: float, nota2: float) -> float:
    """
    Calcula a média aritmética simples entre duas notas no intervalo [0.0, 10.0].

    Args:
        nota1: Primeira nota (0.0 a 10.0).
        nota2: Segunda nota (0.0 a 10.0).

    Returns:
        Média arredondada para 2 casas decimais.

    Raises:
        ValueError: Se alguma nota estiver fora do intervalo [0, 10].
    """
    if not (0.0 <= nota1 <= 10.0) or not (0.0 <= nota2 <= 10.0):
        raise ValueError("As notas devem estar entre 0.0 e 10.0.")

    return round((nota1 + nota2) / 2, 2)


def avaliar_situacao(media: float, frequencia: float) -> str:
    """
    Define a situação final do estudante com base na média e frequência.

    Regras oficiais:
      1. Se frequência < 75%  -> 'Reprovado por Falta'
      2. Senão, se média >= 7.0 -> 'Aprovado'
      3. Senão, se média >= 5.0 -> 'Recuperação'
      4. Senão                  -> 'Reprovado por Nota'

    Args:
        media: Média final (0.0 a 10.0).
        frequencia: Percentual de presença (0.0 a 100.0).

    Returns:
        Texto correspondente à situação acadêmica.

    Raises:
        ValueError: Se média ou frequência estiverem fora dos limites válidos.
    """
    if not (0.0 <= media <= 10.0):
        raise ValueError("A média deve estar entre 0.0 e 10.0.")
    if not (0.0 <= frequencia <= 100.0):
        raise ValueError("A frequência deve estar entre 0% e 100%.")

    if frequencia < 75:
        return "Reprovado por Falta"
    if media >= 7.0:
        return "Aprovado"
    if media >= 5.0:
        return "Recuperação"
    return "Reprovado por Nota"


def avaliar_estudante(nota1: float, nota2: float, frequencia: float) -> dict:
    """
    Função auxiliar que calcula a média e retorna um resumo completo da avaliação.
    """
    media = calcular_media(nota1, nota2)
    situacao = avaliar_situacao(media, frequencia)
    return {
        "nota1": nota1,
        "nota2": nota2,
        "media": media,
        "frequencia": frequencia,
        "situacao": situacao,
    }