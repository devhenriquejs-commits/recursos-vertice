<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vértice — Guia Interativo para Desenvolvedores Freelance</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body id="topo">
  <header class="topbar">
    <div class="container topbar-inner">
      <a href="#topo" class="brand">Vértice</a>
      <nav class="nav-links" aria-label="Navegação principal">
        <a href="#fundamentos">Fundamentos</a>
        <a href="#laboratorio">Laboratório</a>
        <a href="#fluxo">Fluxo &amp; Entrega</a>
        <a href="#checklist">Checklist</a>
        <a href="#desafio">Desafio</a>
      </nav>
      <a href="#desafio" class="btn btn-primary btn-sm">Testar Conhecimento</a>
    </div>
  </header>

  <main>
    <!-- Hero & Modelo Mental -->
    <section id="fundamentos" class="hero">
      <div class="hero-grid-bg" aria-hidden="true"></div>
      <div class="container hero-content">
        <div class="hero-split">
          <div class="hero-left">
            <p class="kicker-light">Guia prático · Versão 2026 · ISO/IEC 27001, 27002, PCN, GCN, PDCA e ITIL 4</p>
            <h1>Engenharia freelance com segurança, continuidade e rigor de serviço.</h1>
            <p class="hero-lead">
              Transforme referências oficiais de mercado em um método enxuto para desenvolver, entregar e operar sistemas pequenos e médios — reduzindo riscos operacionais sem criar burocracia.
            </p>
            <div class="hero-actions">
              <a href="#laboratorio" class="btn btn-sky">Explorar laboratórios</a>
              <a href="#checklist" class="btn btn-outline-light">Abrir checklist mestre</a>
            </div>

            <div class="questions-block">
              <p class="questions-title">As 4 perguntas antes, durante e depois de cada projeto</p>
              <div class="questions-grid" id="questionsGrid"></div>
            </div>
          </div>

          <div class="hero-right">
            <div class="panel card-elevated">
              <div class="panel-header">
                <div>
                  <h2>Modelo mental recomendado</h2>
                  <p class="muted">Selecione uma camada para explorar sua aplicação prática</p>
                </div>
                <span class="mono-meta">4 camadas</span>
              </div>
              <div class="segmented" id="layerTabs" role="tablist"></div>
              <div class="layer-detail" id="layerDetail"></div>
            </div>
          </div>
        </div>

        <div class="hero-metrics">
          <div class="metric-card"><strong class="mono">04</strong><span>Camadas integradas</span><small>Segurança, Continuidade, Melhoria e Serviço</small></div>
          <div class="metric-card"><strong class="mono">09</strong><span>Fases de projeto</span><small>Da descoberta de escopo até a melhoria PDCA</small></div>
          <div class="metric-card"><strong class="mono">20</strong><span>Controles no checklist</span><small>Itens auditáveis com evidências simples</small></div>
          <div class="metric-card"><strong class="mono">09</strong><span>Documentos enxutos</span><small>README, Runbook, Changelog, Acessos e PCN</small></div>
        </div>
      </div>
    </section>

    <!-- Laboratórios Interativos -->
    <section id="laboratorio" class="section section-alt">
      <div class="container">
        <p class="kicker">Capítulos 2 a 6 · Laboratórios interativos de aprendizado</p>
        <h2 class="section-title">Pratique cada disciplina antes de aplicar em produção</h2>
        <p class="section-sub">Alterne entre os módulos para simular matriz de riscos, auditar código seguro, testar metas de RTO/RPO, explorar o ciclo PDCA e montar cláusulas de SLA.</p>

        <div class="lab-tabs card-elevated" id="labTabs" role="tablist"></div>
        <div class="lab-stage" id="labStage"></div>
      </div>
    </section>

    <!-- Fluxo, Documentação & Entrega -->
    <section id="fluxo" class="section">
      <div class="container">
        <div class="section-head-row">
          <div>
            <p class="kicker">Capítulos 7, 8 e 9 · Do levantamento de escopo ao aceite final</p>
            <h2 class="section-title">Fluxo de 9 fases, documentação enxuta e entrega rastreável</h2>
          </div>
          <div class="segmented" id="flowTabs" role="tablist"></div>
        </div>
        <div id="flowStage" class="mt-24"></div>
      </div>
    </section>

    <!-- Checklist Mestre -->
    <section id="checklist" class="section section-alt">
      <div class="container checklist-layout">
        <div class="panel card-elevated">
          <div class="panel-header">
            <div>
              <p class="kicker">Capítulo 10 · Auditoria de projeto</p>
              <h2>Checklist mestre do desenvolvedor freelance</h2>
            </div>
            <div class="checklist-counter">
              <strong id="checklistScore" class="mono">0/20</strong>
              <span id="checklistPct">0% concluído</span>
            </div>
          </div>
          <div class="progress-track"><div class="progress-fill" id="checklistBar"></div></div>
          <div class="toolbar">
            <div class="segmented" id="checklistFilters"></div>
            <div class="toolbar-actions">
              <button type="button" class="btn btn-outline btn-sm" id="copyMarkdownBtn">Copiar Markdown</button>
              <button type="button" class="btn btn-outline btn-sm" id="resetChecklistBtn">Zerar</button>
            </div>
          </div>
          <div class="checklist-grid" id="checklistGrid"></div>
        </div>

        <aside class="aside-stack">
          <div class="panel card-elevated">
            <h3>Como apresentar isso ao cliente</h3>
            <p class="text-sm muted">
              Posicione seu serviço como desenvolvimento com boas práticas de segurança, continuidade e gestão de serviço. Evite afirmar que o sistema é “certificado ISO 27001” apenas por aplicar controles inspirados na norma: a 27001 trata de requisitos de SGSI e a 27002 fornece orientação de controles (não certificável isoladamente).
            </p>
            <div class="callout-sky">
              <strong>Mensagem de valor para propostas</strong>
              <p id="valuePitchText">
                “O sistema é desenvolvido com foco em segurança, rastreabilidade, continuidade e qualidade operacional. As práticas são dimensionadas ao risco e ao contexto do projeto, com documentação, controle de mudanças, backup, recuperação, monitoramento e melhoria contínua.”
              </p>
              <button type="button" class="btn btn-primary btn-sm" id="copyPitchBtn">Copiar texto</button>
            </div>
          </div>
          <div class="panel card-elevated">
            <h3>Próximo passo: kit repetível</h3>
            <p class="text-sm">Checklist de projeto · Matriz de riscos · Política de backup · PCN / Runbook · Registro de incidentes · Registro de mudanças · Termo de aceite · SLA.</p>
          </div>
        </aside>
      </div>
    </section>

    <!-- Desafio Prático -->
    <section id="desafio" class="section">
      <div class="container quiz-layout">
        <div>
          <p class="kicker">Fixação prática · 8 cenários reais</p>
          <h2 class="section-title">Desafio de decisão para desenvolvedores</h2>
          <p class="section-sub">Teste seu raciocínio diante de situações reais de segurança, continuidade, código seguro, SLA e entrega ao cliente.</p>
          <div class="panel card-elevated mt-24">
            <div class="panel-header-simple">
              <strong>Progresso do desafio</strong>
              <span class="mono" id="quizProgressLabel">0/8 respondidas</span>
            </div>
            <div class="quiz-dots" id="quizNavDots"></div>
          </div>
        </div>
        <div class="panel card-elevated" id="quizStage"></div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-grid">
      <div>
        <div class="brand-light">Vértice</div>
        <p class="footer-desc">Guia interativo de aprendizado baseado em boas práticas operacionais para desenvolvimento de sistemas freelance.</p>
        <p class="footer-legal">Aviso importante: este material é um guia operacional adaptado para profissionais freelancers. Não substitui textos oficiais das normas, contratos, requisitos legais (como a LGPD) ou avaliação formal de certificação.</p>
      </div>
      <div class="refs-grid">
        <div class="ref-card"><strong>ISO/IEC 27001:2022</strong><span>Requisitos para Sistema de Gestão de Segurança da Informação (SGSI).</span></div>
        <div class="ref-card"><strong>ISO/IEC 27002:2022</strong><span>Orientação com 93 controles em 4 temas (organizacional, pessoas, físico e tecnológico).</span></div>
        <div class="ref-card"><strong>ISO/IEC 27001:2022/Amd 1:2024</strong><span>Alteração relacionada a mudanças climáticas aplicada ao contexto do SGSI.</span></div>
        <div class="ref-card"><strong>PeopleCert — ITIL 4 Foundation</strong><span>Práticas de gestão de serviços, melhoria contínua, SLAs e métricas.</span></div>
      </div>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
