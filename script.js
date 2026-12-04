"use strict";

const STORAGE_KEYS = {
  THEME: "ch_theme",
  FONT_SIZE: "ch_font_size",
  SESSION: "ch_session_user",
  ACADEMIC_DATA: "ch_academic_records_v1"
};

const MOCK_USERS = [
  {
    perfil: "aluno",
    usuario: "2026001",
    email: "lucas.mendes@horizonte.edu.br",
    senha: "aluno123",
    nome: "Lucas Mendes",
    turma: "3º Ano Técnico — Desenvolvimento de Sistemas"
  },
  {
    perfil: "professor",
    usuario: "carla@horizonte.edu.br",
    email: "carla@horizonte.edu.br",
    senha: "prof123",
    nome: "Prof.ª Carla Nogueira",
    disciplina: "Desenvolvimento Web"
  }
];

const CONSULTA_DATA = {
  disciplinas: [
    {
      tag: "Técnico • 120h",
      titulo: "Desenvolvimento Web",
      descricao: "HTML5 semântico, CSS3 responsivo, acessibilidade WCAG e JavaScript moderno."
    },
    {
      tag: "Técnico • 100h",
      titulo: "Engenharia de Software",
      descricao: "Requisitos, arquitetura MVP, versionamento Git e testes unitários automatizados."
    },
    {
      tag: "Ensino Médio • 80h",
      titulo: "Matemática Aplicada",
      descricao: "Funções, estatística descritiva e resolução de problemas voltados ao ENEM."
    },
    {
      tag: "Ensino Médio • 80h",
      titulo: "Língua Portuguesa e Redação",
      descricao: "Interpretação crítica, gramática contextualizada e produção textual dissertativa."
    },
    {
      tag: "Fundamental • 60h",
      titulo: "Robótica Educacional",
      descricao: "Lógica de programação em blocos, sensores e projetos interdisciplinares."
    },
    {
      tag: "Técnico • 90h",
      titulo: "Banco de Dados e Modelagem",
      descricao: "Modelagem entidade-relacionamento, normalização e fundamentos de persistência."
    }
  ],
  avisos: [
    {
      tag: "Aviso • 02/12/2026",
      titulo: "Feira de Ciências e Tecnologia",
      descricao: "A exposição anual dos projetos técnicos acontecerá no sábado, das 09h às 15h, no pátio central."
    },
    {
      tag: "Aviso • 28/11/2026",
      titulo: "Prazo de Revisão de Notas",
      descricao: "Estudantes podem consultar o Boletim Digital e solicitar revisão até sexta-feira junto à coordenação."
    },
    {
      tag: "Aviso • 20/11/2026",
      titulo: "Plantão Pedagógico de Recuperação",
      descricao: "Aulas extras de apoio em Matemática e Programação às terças e quintas, das 14h às 16h."
    }
  ],
  editais: [
    {
      tag: "Edital nº 01/2026",
      titulo: "Processo Seletivo de Bolsas de Estudo",
      descricao: "Inscrições abertas para bolsas parciais e integrais no Ensino Médio e Técnico."
    },
    {
      tag: "Edital nº 04/2026",
      titulo: "Monitoria de Programação e Interfaces",
      descricao: "Seleção de 6 estudantes do 2º e 3º ano para atuação como monitores nos laboratórios."
    },
    {
      tag: "Edital nº 07/2026",
      titulo: "Calendário de Rematrícula 2027",
      descricao: "Normas, documentação obrigatória e prazos para renovação de matrícula online."
    }
  ]
};

const DEFAULT_ACADEMIC_RECORDS = [
  { id: 1, matricula: "2026001", aluno: "Lucas Mendes", disciplina: "Desenvolvimento Web", professor: "Prof.ª Carla Nogueira", nota1: 8.5, nota2: 7.5, frequencia: 92 },
  { id: 2, matricula: "2026002", aluno: "Ana Beatriz Rocha", disciplina: "Desenvolvimento Web", professor: "Prof.ª Carla Nogueira", nota1: 6.0, nota2: 5.5, frequencia: 85 },
  { id: 3, matricula: "2026003", aluno: "Gabriel Oliveira", disciplina: "Desenvolvimento Web", professor: "Prof.ª Carla Nogueira", nota1: 4.5, nota2: 4.0, frequencia: 88 },
  { id: 4, matricula: "2026004", aluno: "Mariana Souza", disciplina: "Desenvolvimento Web", professor: "Prof.ª Carla Nogueira", nota1: 9.0, nota2: 8.5, frequencia: 70 },
  { id: 5, matricula: "2026005", aluno: "Rafael Costa", disciplina: "Desenvolvimento Web", professor: "Prof.ª Carla Nogueira", nota1: 7.0, nota2: 7.0, frequencia: 75 },

  { id: 6, matricula: "2026001", aluno: "Lucas Mendes", disciplina: "Engenharia de Software", professor: "Prof. Marcos Lima", nota1: 6.5, nota2: 6.0, frequencia: 88 },
  { id: 7, matricula: "2026001", aluno: "Lucas Mendes", disciplina: "Matemática Aplicada", professor: "Prof.ª Helena Dias", nota1: 4.5, nota2: 5.0, frequencia: 95 },
  { id: 8, matricula: "2026001", aluno: "Lucas Mendes", disciplina: "Língua Portuguesa", professor: "Prof. Ricardo Alves", nota1: 8.0, nota2: 9.0, frequencia: 72 }
];

/**
 * Calcula a média aritmética simples entre duas notas.
 * @param {number} nota1
 * @param {number} nota2
 * @returns {number}
 */
function calcularMedia(nota1, nota2) {
  const n1 = Number(nota1) || 0;
  const n2 = Number(nota2) || 0;
  return Math.round(((n1 + n2) / 2) * 100) / 100;
}

/**
 * Avalia a situação final do estudante segundo as regras institucionais:
 * - Frequência < 75% -> Reprovado por Falta
 * - Média >= 7.0     -> Aprovado
 * - Média >= 5.0     -> Recuperação
 * - Média < 5.0      -> Reprovado por Nota
 * @param {number} media
 * @param {number} frequencia
 * @returns {{ texto: string, classe: string }}
 */
function avaliarSituacao(media, frequencia) {
  if (frequencia < 75) {
    return { texto: "Reprovado por Falta", classe: "status-reprovado-falta" };
  }
  if (media >= 7.0) {
    return { texto: "Aprovado", classe: "status-aprovado" };
  }
  if (media >= 5.0) {
    return { texto: "Recuperação", classe: "status-recuperacao" };
  }
  return { texto: "Reprovado por Nota", classe: "status-reprovado-nota" };
}

/** Limita um número dentro de um intervalo [min, max] */
function limitarValor(valor, min, max) {
  const num = parseFloat(valor);
  if (Number.isNaN(num)) return min;
  return Math.min(Math.max(num, min), max);
}

function obterRegistrosAcademicos() {
  const salvo = localStorage.getItem(STORAGE_KEYS.ACADEMIC_DATA);
  if (salvo) {
    try {
      return JSON.parse(salvo);
    } catch {
      // Se houver erro de leitura, restaura o padrão
    }
  }
  localStorage.setItem(STORAGE_KEYS.ACADEMIC_DATA, JSON.stringify(DEFAULT_ACADEMIC_RECORDS));
  return JSON.parse(JSON.stringify(DEFAULT_ACADEMIC_RECORDS));
}

function salvarRegistrosAcademicos(registros) {
  localStorage.setItem(STORAGE_KEYS.ACADEMIC_DATA, JSON.stringify(registros));
}

function inicializarAcessibilidade() {
  const html = document.documentElement;
  const btnDecrease = document.getElementById("btn-font-decrease");
  const btnReset = document.getElementById("btn-font-reset");
  const btnIncrease = document.getElementById("btn-font-increase");
  const btnTheme = document.getElementById("btn-theme-toggle");
  const btnContrast = document.getElementById("btn-contrast-toggle");

  const MIN_FONT = 12;
  const DEFAULT_FONT = 16;
  const MAX_FONT = 22;

  let currentFontSize = parseInt(localStorage.getItem(STORAGE_KEYS.FONT_SIZE), 10) || DEFAULT_FONT;

  const aplicarFonte = (tamanho) => {
    currentFontSize = Math.min(Math.max(tamanho, MIN_FONT), MAX_FONT);
    html.style.fontSize = `${currentFontSize}px`;
    localStorage.setItem(STORAGE_KEYS.FONT_SIZE, String(currentFontSize));
  };

  aplicarFonte(currentFontSize);

  btnDecrease?.addEventListener("click", () => aplicarFonte(currentFontSize - 2));
  btnReset?.addEventListener("click", () => aplicarFonte(DEFAULT_FONT));
  btnIncrease?.addEventListener("click", () => aplicarFonte(currentFontSize + 2));

  const aplicarTema = (tema) => {
    html.setAttribute("data-theme", tema);
    localStorage.setItem(STORAGE_KEYS.THEME, tema);

    if (btnTheme) {
      const isDark = tema === "dark";
      btnTheme.setAttribute("aria-pressed", String(isDark));
      btnTheme.textContent = isDark ? "☀️ Modo Claro" : "🌙 Modo Escuro";
    }

    if (btnContrast) {
      const isHigh = tema === "high-contrast";
      btnContrast.setAttribute("aria-pressed", String(isHigh));
    }
  };

  const temaSalvo = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  aplicarTema(temaSalvo);

  btnTheme?.addEventListener("click", () => {
    const atual = html.getAttribute("data-theme");
    aplicarTema(atual === "dark" ? "light" : "dark");
  });

  btnContrast?.addEventListener("click", () => {
    const atual = html.getAttribute("data-theme");
    aplicarTema(atual === "high-contrast" ? "light" : "high-contrast");
  });
}

function inicializarMenuMobile() {
  const btnMenu = document.getElementById("btn-menu-toggle");
  const nav = document.getElementById("nav-principal");
  if (!btnMenu || !nav) return;

  btnMenu.addEventListener("click", () => {
    const aberto = nav.classList.toggle("is-open");
    btnMenu.setAttribute("aria-expanded", String(aberto));
    btnMenu.setAttribute("aria-label", aberto ? "Fechar menu de navegação" : "Abrir menu de navegação");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      btnMenu.setAttribute("aria-expanded", "false");
    });
  });
}

function inicializarCarrossel() {
  const slides = Array.from(document.querySelectorAll(".carousel-slide"));
  const dots = Array.from(document.querySelectorAll(".carousel-dot"));
  const btnPrev = document.getElementById("carousel-prev");
  const btnNext = document.getElementById("carousel-next");
  const btnPause = document.getElementById("carousel-pause");

  if (slides.length === 0) return;

  let indiceAtual = 0;
  let pausado = false;
  let timer = null;

  const exibirSlide = (novoIndice) => {
    indiceAtual = (novoIndice + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const ativo = i === indiceAtual;
      slide.hidden = !ativo;
      slide.classList.toggle("is-active", ativo);
    });

    dots.forEach((dot, i) => {
      const ativo = i === indiceAtual;
      dot.classList.toggle("is-active", ativo);
      dot.setAttribute("aria-selected", String(ativo));
    });
  };

  const iniciarAutoplay = () => {
    clearInterval(timer);
    if (!pausado) {
      timer = setInterval(() => exibirSlide(indiceAtual + 1), 5500);
    }
  };

  btnPrev?.addEventListener("click", () => {
    exibirSlide(indiceAtual - 1);
    iniciarAutoplay();
  });

  btnNext?.addEventListener("click", () => {
    exibirSlide(indiceAtual + 1);
    iniciarAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      exibirSlide(Number(dot.dataset.slide));
      iniciarAutoplay();
    });
  });

  btnPause?.addEventListener("click", () => {
    pausado = !pausado;
    btnPause.setAttribute("aria-pressed", String(pausado));
    btnPause.textContent = pausado ? "▶ Retomar" : "⏸ Pausar";

    if (pausado) {
      clearInterval(timer);
    } else {
      iniciarAutoplay();
    }
  });

  exibirSlide(0);
  iniciarAutoplay();
}

function inicializarCentralConsulta() {
  const container = document.getElementById("consulta-resultados");
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
  const inputBusca = document.getElementById("busca-consulta");

  if (!container || tabBtns.length === 0) return;

  let abaAtual = "disciplinas";

  const renderizar = () => {
    const termo = (inputBusca?.value || "").trim().toLowerCase();
    const lista = CONSULTA_DATA[abaAtual] || [];

    const filtrados = lista.filter((item) => {
      const texto = `${item.tag} ${item.titulo} ${item.descricao}`.toLowerCase();
      return texto.includes(termo);
    });

    if (filtrados.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p><strong>Nenhum resultado encontrado</strong> para "${termo}" nesta categoria.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtrados
      .map(
        (item) => `
          <article class="card card-hover">
            <span class="meta-tag">${item.tag}</span>
            <h3>${item.titulo}</h3>
            <p>${item.descricao}</p>
          </article>
        `
      )
      .join("");
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      abaAtual = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const ativo = b === btn;
        b.classList.toggle("is-active", ativo);
        b.setAttribute("aria-selected", String(ativo));
      });
      renderizar();
    });
  });

  inputBusca?.addEventListener("input", renderizar);
  renderizar();
}

function inicializarFormularioContato() {
  const form = document.getElementById("form-contato");
  if (!form) return;

  const campoNome = document.getElementById("contato-nome");
  const campoEmail = document.getElementById("contato-email");
  const campoTel = document.getElementById("contato-telefone");
  const campoMsg = document.getElementById("contato-mensagem");
  const campoLgpd = document.getElementById("contato-lgpd");
  const boxSucesso = document.getElementById("contato-sucesso");

  campoTel.addEventListener("input", (event) => {
    let digitos = event.target.value.replace(/\D/g, "").slice(0, 11);
    if (digitos.length > 6) {
      const corte = digitos.length === 11 ? 7 : 6;
      digitos = `(${digitos.slice(0, 2)}) ${digitos.slice(2, corte)}-${digitos.slice(corte)}`;
    } else if (digitos.length > 2) {
      digitos = `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
    } else if (digitos.length > 0) {
      digitos = `(${digitos}`;
    }
    event.target.value = digitos;
  });

  const definirErro = (id, mensagem) => {
    const el = document.getElementById(id);
    if (el) el.textContent = mensagem;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    boxSucesso.hidden = true;

    let valido = true;

    if (campoNome.value.trim().length < 3) {
      definirErro("erro-nome", "Informe seu nome completo (mínimo 3 caracteres).");
      valido = false;
    } else {
      definirErro("erro-nome", "");
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(campoEmail.value.trim())) {
      definirErro("erro-email", "Informe um endereço de e-mail válido.");
      valido = false;
    } else {
      definirErro("erro-email", "");
    }

    const digitosTel = campoTel.value.replace(/\D/g, "");
    if (digitosTel.length < 10) {
      definirErro("erro-telefone", "Informe um telefone com DDD (10 ou 11 dígitos).");
      valido = false;
    } else {
      definirErro("erro-telefone", "");
    }

    if (campoMsg.value.trim().length < 10) {
      definirErro("erro-mensagem", "Escreva uma mensagem com pelo menos 10 caracteres.");
      valido = false;
    } else {
      definirErro("erro-mensagem", "");
    }

    if (!campoLgpd.checked) {
      definirErro("erro-lgpd", "É necessário aceitar o termo da LGPD para enviar.");
      valido = false;
    } else {
      definirErro("erro-lgpd", "");
    }

    if (!valido) return;

    const codigoAleatorio = Math.floor(100000 + Math.random() * 900000);
    const protocolo = `CH-2026-${codigoAleatorio}`;

    boxSucesso.innerHTML = `
      ✅ Mensagem enviada com sucesso, <strong>${campoNome.value.trim()}</strong>!<br />
      Número de protocolo gerado: <strong>${protocolo}</strong>
    `;
    boxSucesso.hidden = false;
    form.reset();
  });
}

function inicializarLogin() {
  const form = document.getElementById("form-login");
  if (!form) return;

  const inputUsuario = document.getElementById("login-usuario");
  const inputSenha = document.getElementById("login-senha");
  const btnToggleSenha = document.getElementById("btn-toggle-senha");
  const btnDemoAluno = document.getElementById("btn-demo-aluno");
  const btnDemoProf = document.getElementById("btn-demo-professor");
  const boxErro = document.getElementById("login-erro");

  btnToggleSenha?.addEventListener("click", () => {
    const oculta = inputSenha.type === "password";
    inputSenha.type = oculta ? "text" : "password";
    btnToggleSenha.setAttribute("aria-pressed", String(oculta));
    btnToggleSenha.setAttribute("aria-label", oculta ? "Ocultar senha" : "Mostrar senha");
    btnToggleSenha.textContent = oculta ? " Ocultar" : " Mostrar";
  });

  btnDemoAluno?.addEventListener("click", () => {
    form.querySelector('input[name="perfil"][value="aluno"]').checked = true;
    inputUsuario.value = "2026001";
    inputSenha.value = "aluno123";
    boxErro.hidden = true;
  });

  btnDemoProf?.addEventListener("click", () => {
    form.querySelector('input[name="perfil"][value="professor"]').checked = true;
    inputUsuario.value = "carla@horizonte.edu.br";
    inputSenha.value = "prof123";
    boxErro.hidden = true;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    boxErro.hidden = true;

    const perfilSelecionado = form.querySelector('input[name="perfil"]:checked')?.value;
    const usuarioDigitado = inputUsuario.value.trim().toLowerCase();
    const senhaDigitada = inputSenha.value;

    const encontrado = MOCK_USERS.find(
      (u) =>
        u.perfil === perfilSelecionado &&
        (u.usuario.toLowerCase() === usuarioDigitado || u.email.toLowerCase() === usuarioDigitado) &&
        u.senha === senhaDigitada
    );

    if (!encontrado) {
      boxErro.textContent = "Credenciais inválidas para o perfil selecionado. Use os botões de preenchimento rápido acima.";
      boxErro.hidden = false;
      return;
    }

    const sessao = {
      perfil: encontrado.perfil,
      usuario: encontrado.usuario,
      nome: encontrado.nome,
      turma: encontrado.turma || "",
      disciplina: encontrado.disciplina || ""
    };

    sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessao));
    window.location.href = "portal.html";
  });
}

function inicializarPortal() {
  if (!document.body.classList.contains("page-portal")) return;

  const sessaoStr = sessionStorage.getItem(STORAGE_KEYS.SESSION);
  if (!sessaoStr) {
    window.location.href = "login.html";
    return;
  }

  const usuario = JSON.parse(sessaoStr);

  const badgeEl = document.getElementById("portal-user-badge");
  const nomeEl = document.getElementById("portal-user-name");
  const btnLogout = document.getElementById("btn-logout");

  badgeEl.textContent = usuario.perfil === "professor" ? "Professor" : "Aluno";
  nomeEl.textContent = usuario.nome;

  btnLogout?.addEventListener("click", () => {
    sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    window.location.href = "login.html";
  });

  if (usuario.perfil === "aluno") {
    renderizarBoletimAluno(usuario);
  } else {
    renderizarDiarioProfessor(usuario);
  }
}

function renderizarBoletimAluno(usuario) {
  const viewAluno = document.getElementById("view-aluno");
  const tbody = document.getElementById("tabela-boletim-body");
  const subtitulo = document.getElementById("aluno-subtitulo");
  const chipsContainer = document.getElementById("aluno-resumo-chips");

  viewAluno.hidden = false;
  subtitulo.textContent = `Matrícula: ${usuario.usuario} • ${usuario.turma}`;

  const registros = obterRegistrosAcademicos().filter((r) => r.matricula === usuario.usuario);

  let totalAprovadas = 0;

  tbody.innerHTML = registros
    .map((reg) => {
      const media = calcularMedia(reg.nota1, reg.nota2);
      const situacao = avaliarSituacao(media, reg.frequencia);
      if (situacao.texto === "Aprovado") totalAprovadas += 1;

      return `
        <tr>
          <td><strong>${reg.disciplina}</strong></td>
          <td>${reg.professor}</td>
          <td>${reg.nota1.toFixed(1)}</td>
          <td>${reg.nota2.toFixed(1)}</td>
          <td class="media-cell">${media.toFixed(2)}</td>
          <td>${reg.frequencia}%</td>
          <td><span class="status-badge ${situacao.classe}">${situacao.texto}</span></td>
        </tr>
      `;
    })
    .join("");

  chipsContainer.innerHTML = `
    <span class="summary-chip">Disciplinas: ${registros.length}</span>
    <span class="summary-chip">Aprovações: ${totalAprovadas}/${registros.length}</span>
  `;
}

  function renderizarDiarioProfessor(usuario) {
  const viewProf = document.getElementById("view-professor");
  const tbody = document.getElementById("tabela-diario-body");
  const saveStatus = document.getElementById("save-status");
  const btnReset = document.getElementById("btn-reset-dados");

  viewProf.hidden = false;

  const desenharTabela = () => {
    const todosRegistros = obterRegistrosAcademicos();
    const registrosTurma = todosRegistros.filter((r) => r.disciplina === usuario.disciplina);

    tbody.innerHTML = registrosTurma
      .map((reg) => {
        const media = calcularMedia(reg.nota1, reg.nota2);
        const situacao = avaliarSituacao(media, reg.frequencia);

        return `
          <tr data-record-id="${reg.id}">
            <td><code>${reg.matricula}</code></td>
            <td><strong>${reg.aluno}</strong></td>
            <td>
              <input
                type="number"
                class="grade-input"
                data-field="nota1"
                value="${reg.nota1}"
                min="0"
                max="10"
                step="0.1"
                aria-label="Nota 1 de ${reg.aluno}"
              />
            </td>
            <td>
              <input
                type="number"
                class="grade-input"
                data-field="nota2"
                value="${reg.nota2}"
                min="0"
                max="10"
                step="0.1"
                aria-label="Nota 2 de ${reg.aluno}"
              />
            </td>
            <td class="media-cell" data-role="media">${media.toFixed(2)}</td>
            <td>
              <input
                type="number"
                class="grade-input"
                data-field="frequencia"
                value="${reg.frequencia}"
                min="0"
                max="100"
                step="1"
                aria-label="Frequência de ${reg.aluno} em porcentagem"
              />
            </td>
            <td>
              <span class="status-badge ${situacao.classe}" data-role="situacao">
                ${situacao.texto}
              </span>
            </td>
          </tr>
        `;
      })
      .join("");
  };

  tbody.addEventListener("input", (event) => {
    const input = event.target;
    if (!input.classList.contains("grade-input")) return;

    const linha = input.closest("tr");
    const id = Number(linha.dataset.recordId);
    const campo = input.dataset.field;

    const valorValidado =
      campo === "frequencia"
        ? limitarValor(input.value, 0, 100)
        : limitarValor(input.value, 0, 10);

    const todosRegistros = obterRegistrosAcademicos();
    const alvo = todosRegistros.find((r) => r.id === id);
    if (!alvo) return;

    alvo[campo] = valorValidado;
    salvarRegistrosAcademicos(todosRegistros);

    const novaMedia = calcularMedia(alvo.nota1, alvo.nota2);
    const novaSituacao = avaliarSituacao(novaMedia, alvo.frequencia);

    const cellMedia = linha.querySelector('[data-role="media"]');
    const badgeSituacao = linha.querySelector('[data-role="situacao"]');

    cellMedia.textContent = novaMedia.toFixed(2);
    badgeSituacao.textContent = novaSituacao.texto;
    badgeSituacao.className = `status-badge ${novaSituacao.classe}`;

    saveStatus.textContent = "💾 Alteração salva no navegador!";
    clearTimeout(window._saveTimer);
    window._saveTimer = setTimeout(() => {
      saveStatus.textContent = "✓ Dados sincronizados";
    }, 1800);
  });

  btnReset?.addEventListener("click", () => {
    salvarRegistrosAcademicos(DEFAULT_ACADEMIC_RECORDS);
    desenharTabela();
    saveStatus.textContent = "↺ Dados padrão restaurados";
  });

  desenharTabela();
}

document.addEventListener("DOMContentLoaded", () => {
  inicializarAcessibilidade();
  inicializarMenuMobile();
  inicializarCarrossel();
  inicializarCentralConsulta();
  inicializarFormularioContato();
  inicializarLogin();
  inicializarPortal();
});