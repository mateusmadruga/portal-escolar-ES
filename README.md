# Portal Escolar Integrado — Colégio Horizonte

Projeto acadêmico demonstrativo que integra **Desenvolvimento de Interfaces Acessíveis (UI/UX + WCAG)** e **Engenharia de Software (MVP funcional + Testes Unitários Automatizados)** em uma única aplicação web.

---

## Sobre o Sistema

O **Colégio Horizonte** foi projetado com arquitetura **100% front-end demonstrativa (sem banco de dados)**, utilizando dados simulados (*mock data*) e persistência local no navegador (`localStorage` e `sessionStorage`). Isso permite executar toda a demonstração instantaneamente sem configurar servidores ou bancos SQL.

### Duas frentes integradas:
1. **Vitrine Institucional Pública (`index.html`):**
   - Barra de acessibilidade persistente (`A-`, `A`, `A+`, Modo Claro/Escuro e Alto Contraste).
   - Cabeçalho responsivo com menu hambúrguer.
   - Carrossel acessível com botão explícito de **Pausar/Retomar** (conformidade WCAG 2.2.2).
   - Segmentos de ensino e diferenciais com microinterações em `hover`.
   - Central de Consulta com abas interativas (*Disciplinas*, *Avisos Gerais*, *Editais*) e filtro de busca em tempo real.
   - Formulário de contato com máscara de telefone brasileiro, validação JS, aceite LGPD e geração de protocolo.

2. **Portal Acadêmico — MVP Funcional (`login.html` e `portal.html`):**
   - Autenticação simulada por perfil (`Aluno` ou `Professor`) com botões de preenchimento rápido para apresentações.
   - **Visão do Aluno:** Boletim Digital somente leitura.
   - **Visão do Professor:** Diário de Classe editável com recálculo instantâneo de média/situação e salvamento automático no `localStorage`.

---

## Regras de Negócio Acadêmicas

As regras abaixo estão implementadas no front-end (`script.js`) e espelhadas no módulo Python (`regras_academicas.py`) para validação automatizada:

| Condição | Resultado |
| :--- | :--- |
| `Frequência < 75%` | **Reprovado por Falta** |
| `Frequência >= 75%` e `Média >= 7.0` | **Aprovado** |
| `Frequência >= 75%` e `5.0 <= Média < 7.0` | **Recuperação** |
| `Frequência >= 75%` e `Média < 5.0` | **Reprovado por Nota** |

> **Fórmula da Média:** `Média = (Nota 1 + Nota 2) / 2`

---

## Diferenciais de Acessibilidade e Arquitetura

- **Contraste WCAG AA/AAA:** Paleta baseada em variáveis CSS para os modos Claro, Escuro e Alto Contraste.
- **Navegação por Teclado:** *Skip link* para pular ao conteúdo principal e foco visível (`:focus-visible`) em todos os elementos interativos.
- **Persistência Inteligente:** Preferências visuais e edições de notas sobrevivem ao recarregamento da página via `localStorage`; a sessão do usuário usa `sessionStorage`.

---

## Como Executar Localmente

### 1. Executando a Aplicação Web (VS Code + Live Server)
1. Abra a pasta do projeto no **VS Code**.
2. Instale a extensão **Live Server** (caso ainda não tenha).
3. Clique com o botão direito em `index.html` e escolha **"Open with Live Server"**.

#### Credenciais Demonstrativas (ou use os botões rápidos na tela de login)
- **Aluno:** Matrícula `2026001` | Senha `aluno123`
- **Professor:** E-mail `carla@horizonte.edu.br` | Senha `prof123`

> **Dica para apresentação:** Faça login como **Professor**, altere a nota ou frequência do aluno **Lucas Mendes (`2026001`)**, clique em **Sair** e entre como **Aluno**. A mudança aparecerá imediatamente no Boletim Digital dele!

---

### 2. Executando os Testes Automatizados (Python + pytest)
No terminal, dentro da pasta do projeto, execute:

```bash
pip install pytest
pytest -v