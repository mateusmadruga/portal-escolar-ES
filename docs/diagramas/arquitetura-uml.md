# Diagramas de Arquitetura, UML e Modelo Conceitual de Dados

## 1. Modelo Conceitual de Dados (Diagrama ER)

```mermaid
erDiagram
    USUARIO ||--o| ALUNO : "pode ser"
    USUARIO ||--o| PROFESSOR : "pode ser"
    TURMA ||--|{ DISCIPLINA : "contém"
    PROFESSOR ||--|{ DISCIPLINA : "ministra"
    ALUNO ||--|{ AVALIACAO : "possui"
    DISCIPLINA ||--|{ AVALIACAO : "registra"

    USUARIO {
        int id PK
        string nome
        string email
        string perfil "aluno | professor"
    }
    ALUNO {
        int id PK
        string matricula
        string serie
    }
    PROFESSOR {
        int id PK
        string registro_funcional
        string area
    }
    TURMA {
        int id PK
        string nome
        int ano_letivo
    }
    DISCIPLINA {
        int id PK
        string nome
        int carga_horaria
    }
    AVALIACAO {
        int id PK
        float nota1
        float nota2
        int frequencia
        string situacao "calculada"
    }
```

## 2. Diagrama de Casos de Uso

```mermaid
flowchart LR
    Visitante((Visitante))
    Aluno((Aluno))
    Professor((Professor))

    subgraph Portal_Escolar_Integrado [Portal Escolar Integrado]
        UC1([Consultar Segmentos e Disciplinas])
        UC2([Configurar Acessibilidade WCAG])
        UC3([Enviar Formulário de Contato])
        UC4([Autenticar no Portal])
        UC5([Consultar Boletim e Frequência])
        UC6([Lançar Notas e Frequência])
        UC7([Calcular Média e Situação])
    end

    Visitante --> UC1
    Visitante --> UC2
    Visitante --> UC3
    Aluno --> UC2
    Aluno --> UC4
    Aluno --> UC5
    Professor --> UC2
    Professor --> UC4
    Professor --> UC6
    UC6 -.->|include| UC7
```

## 3. Diagrama de Classes

```mermaid
classDiagram
    class Usuario {
        +int id
        +string nome
        +string email
        +string perfil
        +autenticar(senha: string) bool
    }
    class Aluno {
        +int id
        +string matricula
        +string serie
        +consultarBoletim() List~NotaFrequencia~
    }
    class Professor {
        +int id
        +string registroFuncional
        +lancarAvaliacao(alunoId: int, n1: float, n2: float, freq: int) void
    }
    class Turma {
        +int id
        +string nome
        +int anoLetivo
    }
    class Disciplina {
        +int id
        +string nome
        +int cargaHoraria
    }
    class NotaFrequencia {
        +int id
        +float nota1
        +float nota2
        +int frequencia
        +calcularMedia() float
        +avaliarSituacao() string
    }

    Usuario <|-- Aluno
    Usuario <|-- Professor
    Turma "1" *-- "1..*" Disciplina
    Professor "1" --> "1..*" Disciplina : ministra
    Aluno "1" --> "1..*" NotaFrequencia : possui
    Disciplina "1" --> "1..*" NotaFrequencia : registra
```

## 4. Diagrama de Sequência (Lançamento de Notas)

```mermaid
sequenceDiagram
    actor P as Professor
    participant UI as Portal Front-end
    participant API as FastAPI Controller
    participant Svc as AcademicService
    participant DB as Dados em Memória / LocalStorage

    P->>UI: Preenche N1, N2 e Frequência e clica em Salvar
    UI->>API: PUT /api/avaliacoes/{id} (JSON)
    API->>Svc: atualizar_avaliacao(n1, n2, freq)
    Svc->>Svc: validar_intervalos() & calcular_media()
    Svc->>Svc: determinar_situacao(media, freq)
    Svc->>DB: Atualiza registro acadêmico
    DB-->>Svc: Registro atualizado
    Svc-->>API: AvaliacaoResponse (media, situacao)
    API-->>UI: HTTP 200 OK (JSON)
    UI-->>P: Exibe confirmação e atualiza badge de status
```