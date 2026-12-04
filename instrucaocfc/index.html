const QUESTIONS = [
  { n: "01", q: "O que estou protegendo?", d: "Código-fonte, banco de dados, credenciais, dados pessoais e infraestrutura." },
  { n: "02", q: "O que pode dar errado?", d: "Vazamento, indisponibilidade, exclusão acidental, falha de deploy ou conta comprometida." },
  { n: "03", q: "Como continuo o serviço?", d: "Backup, restauração testada, documentação, plano de contingência e contatos." },
  { n: "04", q: "Como melhoro?", d: "Medir incidentes, registrar problemas, revisar mudanças e aplicar melhoria contínua." }
];

const LAYERS = [
  {
    id: "seg", name: "Segurança", ref: "ISO/IEC 27001 + 27002",
    title: "Como reduzir riscos e o que estou protegendo?",
    desc: "Definir escopo e ativos críticos, avaliar ameaças e aplicar controles proporcionais com evidências simples.",
    items: ["Acesso individual com menor privilégio e MFA", "Segredos fora do código em secret manager/.env", "Validação e autorização aplicadas no servidor"],
    warn: "Tratar segurança apenas como instalar HTTPS ou afirmar certificação ISO 27001 sem SGSI formal."
  },
  {
    id: "cont", name: "Continuidade", ref: "PCN + GCN",
    title: "O que pode dar errado e como recupero o serviço?",
    desc: "Criar um Plano de Continuidade proporcional ao sistema com prioridades, RTO, RPO, contatos e teste de restore.",
    items: ["Matriz de continuidade por criticidade", "Fluxo: backup → diagnóstico → recuperação → validação → comunicação → encerramento", "Simulação periódica de restauração registrada"],
    warn: "Configurar backup automático na nuvem e nunca testar se o restore realmente funciona."
  },
  {
    id: "mel", name: "Melhoria", ref: "PDCA",
    title: "Como aprendo com os resultados e incidentes?",
    desc: "Operar em ciclo contínuo (Plan, Do, Check, Act) para não tratar segurança e qualidade como tarefa única.",
    items: ["Medir incidentes/mês e tempo de correção", "Revisar mudanças e dependências críticas", "Converter falhas em checklists obrigatórios"],
    warn: "Corrigir um bug urgente em produção sem atualizar procedimentos para evitar recorrência."
  },
  {
    id: "serv", name: "Serviço", ref: "ITIL 4",
    title: "Como entregar e operar com qualidade para o cliente?",
    desc: "Sair do modelo 'entreguei o código' e estruturar suporte, controle de mudanças, documentação e SLA claro.",
    items: ["Separar incidentes críticos de novas demandas", "Entregar README, Runbook, Changelog e aceite", "Controlar fornecedores de cloud, DNS e APIs"],
    warn: "Misturar correção de produção com pedidos de novas funcionalidades sem previsão em contrato."
  }
];

const LABS = [
  { id: "iso1", title: "ISO 27001 · Riscos", sub: "Registro e evidências" },
  { id: "iso2", title: "ISO 27002 · Código", sub: "Controles e segurança" },
  { id: "pcn", title: "PCN + GCN · RTO/RPO", sub: "Simulador de crise" },
  { id: "pdca", title: "PDCA · Melhoria", sub: "Ciclo e indicadores" },
  { id: "itil", title: "ITIL 4 · Serviço", sub: "Triagem e SLA" }
];

const RISKS = [
  { risco: "Credencial do banco exposta", imp: "Alto", prob: "Médio", trat: "Secret manager + rotação + menor privilégio", evid: "Registro de configuração" },
  { risco: "Falha no deploy", imp: "Médio", prob: "Médio", trat: "Staging + rollback + backup", evid: "Log de deploy" },
  { risco: "Exclusão de dados", imp: "Alto", prob: "Baixo/Médio", trat: "Backup automático + teste de restauração", evid: "Relatório de teste" },
  { risco: "Conta administrativa comprometida", imp: "Alto", prob: "Médio", trat: "MFA + acesso individual + revisão", evid: "Checklist de acessos" }
];

const MASTER_ITEMS = [
  ["Escopo e requisitos documentados", "seg", "Cap. 2 · ISO 27001"],
  ["Ativos e dependências identificados", "seg", "Cap. 2 · ISO 27001"],
  ["Riscos principais registrados", "seg", "Cap. 2 · ISO 27001"],
  ["Acessos individuais e menor privilégio", "seg", "Cap. 3 · ISO 27002"],
  ["MFA ativado nas contas críticas", "seg", "Cap. 3 · ISO 27002"],
  ["Segredos fora do código", "seg", "Cap. 3 · ISO 27002"],
  ["HTTPS/TLS quando aplicável", "seg", "Cap. 3 · ISO 27002"],
  ["Validação de entrada e autorização no servidor", "seg", "Cap. 3 · Código Seguro"],
  ["Dependências revisadas/atualizadas", "seg", "Cap. 3 · ISO 27002"],
  ["Logs sem dados sensíveis desnecessários", "seg", "Cap. 3 · ISO 27002"],
  ["Backup configurado", "cont", "Cap. 4 · PCN + GCN"],
  ["Restauração testada", "cont", "Cap. 4 · PCN + GCN"],
  ["RTO/RPO definidos para sistema crítico", "cont", "Cap. 4 · PCN + GCN"],
  ["PCN/runbook disponível", "cont", "Cap. 4 · PCN + GCN"],
  ["Deploy com rollback", "cont", "Cap. 7 · Fluxo"],
  ["Incidentes registrados", "mel", "Cap. 5 · PDCA"],
  ["Mudanças relevantes registradas", "mel", "Cap. 6 · ITIL 4"],
  ["SLA/escopo de suporte definido", "serv", "Cap. 6 · ITIL 4"],
  ["Métricas e melhoria contínua", "mel", "Cap. 5 · PDCA"],
  ["Aceite da entrega registrado", "serv", "Cap. 9 · Entrega"]
];

const QUIZ = [
  { c: "Cap. 1 e 10 · ISO 27001 vs 27002", q: "Após aplicar controles inspirados na ISO 27002 em um projeto freelance, como apresentar ao cliente?", opts: ["Afirmar que o sistema é certificado ISO 27001 e 27002.", "Posicionar como boas práticas inspiradas nas normas, sem alegar certificação.", "Substituir o contrato de SLA pela norma."], ok: 1, exp: "A ISO 27001 define requisitos de SGSI certificável; a 27002 fornece orientação de controles e não é certificável isoladamente." },
  { c: "Cap. 4 · RTO e RPO", q: "Um banco possui RTO alvo de 4h e RPO alvo de 1h. O que isso significa?", opts: ["Fica 1h fora e perde 4h de dados.", "Deve voltar em até 4h e aceita perder no máximo 1h de dados.", "Backup roda a cada 4h e dura 1 mês."], ok: 1, exp: "RTO é o tempo máximo para restaurar o serviço; RPO é a janela máxima aceitável de perda de dados." },
  { c: "Cap. 8 · Regra de Ouro", q: "Um token de API foi enviado por engano para o Git. Qual a ação correta?", opts: ["Apagar a linha no próximo commit.", "Tratar como incidente: revogar/rotacionar, investigar alcance e registrar.", "Mudar o repositório para privado mantendo a chave."], ok: 1, exp: "Credencial exposta no histórico exige revogação imediata, investigação e registro de incidente." },
  { c: "Cap. 3 · Código Seguro", q: "Como impedir que usuários comuns chamem rotas administrativas da API?", opts: ["Ocultar o botão no menu do front-end.", "Aplicar verificação de autorização diretamente no servidor.", "Usar uma URL longa para a rota."], ok: 1, exp: "Requisições diretas ignoram o front-end; toda autorização precisa ser validada no servidor." },
  { c: "Cap. 5 · PDCA", q: "Criar um checklist obrigatório para novos projetos após um incidente pertence a qual etapa do PDCA?", opts: ["Plan", "Do", "Check", "Act"], ok: 3, exp: "Act consolida correções, atualiza procedimentos e previne recorrência." },
  { c: "Cap. 6 · ITIL 4 e SLA", q: "Um cliente pede um módulo novo que nunca existiu durante a vigência do suporte. Como tratar?", opts: ["Atender como incidente crítico.", "Tratar como mudança/nova demanda fora do escopo de suporte.", "Registrar como erro operacional."], ok: 1, exp: "SLAs claros separam incidentes operacionais de novas funcionalidades (demandas separadas)." },
  { c: "Cap. 9 · Responsabilidades", q: "Quem responde pelo conteúdo e uso dos dados de negócio no sistema entregue?", opts: ["O desenvolvedor freelancer.", "O cliente (freelancer implementa conforme requisitos).", "O provedor DNS."], ok: 1, exp: "Na matriz de responsabilidades, o cliente responde pelo conteúdo e uso dos dados de negócio." },
  { c: "Cap. 2 · ISO 27001", q: "Qual é a regra prática sobre comprovar medidas de segurança?", opts: ["Não basta dizer que existe segurança: registre e mantenha evidência simples.", "Manter segurança sem nenhum registro.", "Registrar apenas em sistemas bancários."], ok: 0, exp: "Logs de deploy, checklists de acesso e testes de restauração garantem rastreabilidade." }
];

// Estado
let activeLayer = "seg";
let activeLab = "iso1";
let activeFlow = "fases";
let checkedIds = JSON.parse(localStorage.getItem("vertice_check") || "[]");
let checkFilter = "all";
let quizIdx = 0;
let quizAnswers = {};
let codeSecureView = false;
let simRto = 2.5, simRpo = 0.5;

// Render Hero Perguntas & Modelo Mental
document.getElementById("questionsGrid").innerHTML = QUESTIONS.map(
  x => `<div class="q-card"><strong>${x.n}. ${x.q}</strong><span>${x.d}</span></div>`
).join("");

function renderLayers() {
  document.getElementById("layerTabs").innerHTML = LAYERS.map(
    l => `<button type="button" class="${l.id === activeLayer ? "active" : ""}" onclick="setLayer('${l.id}')">${l.name}</button>`
  ).join("");
  const cur = LAYERS.find(l => l.id === activeLayer);
  document.getElementById("layerDetail").innerHTML = `
    <div class="mono-meta">${cur.ref}</div>
    <h3 style="margin-top:6px;font-size:1.15rem">${cur.title}</h3>
    <p class="text-sm muted">${cur.desc}</p>
    <ul>${cur.items.map(i => `<li>${i}</li>`).join("")}</ul>
    <div class="callout-warn"><strong>Armadilha comum:</strong> ${cur.warn}</div>
  `;
}
window.setLayer = id => { activeLayer = id; renderLayers(); };

// Render Laboratórios
function renderLabs() {
  document.getElementById("labTabs").innerHTML = LABS.map(
    t => `<button type="button" class="${t.id === activeLab ? "active" : ""}" onclick="setLab('${t.id}')"><strong>${t.title}</strong><span>${t.sub}</span></button>`
  ).join("");
  const stage = document.getElementById("labStage");

  if (activeLab === "iso1") {
    stage.innerHTML = `
      <div class="grid-2">
        <div class="panel card-elevated">
          <h3>Registro de Riscos (ISO/IEC 27001)</h3>
          <table>
            <thead><tr><th>Risco</th><th>Imp. / Prob.</th><th>Tratamento</th><th>Evidência</th></tr></thead>
            <tbody>${RISKS.map(r => `<tr><td><strong>${r.risco}</strong></td><td class="mono">${r.imp} / ${r.prob}</td><td>${r.trat}</td><td>${r.evid}</td></tr>`).join("")}</tbody>
          </table>
          <form class="form-grid" onsubmit="addRisk(event)">
            <input id="rName" placeholder="Novo risco do projeto" required />
            <input id="rTrat" placeholder="Tratamento (ex.: MFA, rollback)" required />
            <input id="rEvid" placeholder="Evidência (ex.: Log de deploy)" required />
            <button type="submit" class="btn btn-primary btn-sm">Adicionar risco</button>
          </form>
        </div>
        <div class="panel card-elevated">
          <h3>Checklist mínimo por projeto</h3>
          <ul class="text-sm" style="padding-left:18px;margin-top:12px">
            <li><strong>1. Escopo:</strong> aplicações, ambientes, dados e fornecedores.</li>
            <li><strong>2. Ativos:</strong> repositório, banco, domínio, cloud e chaves.</li>
            <li><strong>3. Riscos:</strong> confidencialidade, integridade e disponibilidade.</li>
            <li><strong>4. Tratamento:</strong> reduzir, evitar, transferir ou aceitar.</li>
            <li><strong>5. Evidências:</strong> decisões, alterações, backups e testes.</li>
            <li><strong>6. Revisão:</strong> avaliar melhorias após entrega ou incidente.</li>
          </ul>
          <div class="callout-sky"><strong>Regra prática:</strong> não basta dizer que existe segurança; registre o que foi feito com evidência simples.</div>
        </div>
      </div>`;
  } else if (activeLab === "iso2") {
    const vuln = `app.get('/clientes', async (req, res) => {\n  const query = "SELECT id, nome FROM clientes WHERE email = '" + req.query.email + "'";\n  res.json((await db.raw(query)).rows);\n});`;
    const safe = `app.get('/clientes', async (req, res) => {\n  const email = z.string().email().parse(req.query.email);\n  const result = await db.query('SELECT id, nome FROM clientes WHERE email = $1', [email]);\n  res.json(result.rows);\n});`;
    stage.innerHTML = `
      <div class="grid-2">
        <div class="panel card-elevated">
          <div class="panel-header-simple">
            <h3>Auditor de Código Seguro (ISO/IEC 27002)</h3>
            <button type="button" class="btn btn-primary btn-sm" onclick="toggleCode()">${codeSecureView ? "Ver código vulnerável" : "Aplicar controle ISO 27002"}</button>
          </div>
          <pre class="code-box"><code>${codeSecureView ? safe : vuln}</code></pre>
          <p class="text-sm" style="margin-top:12px">${codeSecureView ? "<strong>Controle aplicado:</strong> validação estrita de entrada + consulta parametrizada ($1) isolando dados da estrutura SQL." : "<strong>Vulnerabilidade:</strong> concatenação direta permite SQL Injection. Clique no botão acima para aplicar a correção."}</p>
        </div>
        <div class="panel card-elevated">
          <h3>Boas práticas de código seguro</h3>
          <ul class="text-sm" style="padding-left:18px;margin-top:12px">
            <li>Validar entradas e tratar erros sem vazar internals.</li>
            <li>Usar consultas parametrizadas/ORM contra SQL Injection.</li>
            <li>Aplicar autorização no servidor, não só esconder botões.</li>
            <li>Evitar dados sensíveis em logs, URLs e repositórios.</li>
            <li>Atualizar dependências e separar dev, staging e produção.</li>
          </ul>
        </div>
      </div>`;
  } else if (activeLab === "pcn") {
    const ok = simRto <= 4 && simRpo <= 1;
    stage.innerHTML = `
      <div class="grid-2">
        <div class="panel card-elevated">
          <div class="panel-header-simple">
            <h3>Simulador de RTO e RPO (Banco de Dados)</h3>
            <span class="status-badge ${ok ? "status-ok" : "status-bad"}">${ok ? "Dentro das metas" : "Excede meta PCN"}</span>
          </div>
          <p class="muted">Meta do guia para Banco de Dados (Crítica): RTO alvo 4h · RPO alvo 1h</p>
          <div style="margin-top:16px">
            <label class="text-sm"><strong>Tempo simulado de recuperação (RTO):</strong> <span class="mono">${simRto.toFixed(1)}h</span></label><br/>
            <input type="range" min="0.5" max="8" step="0.5" value="${simRto}" oninput="updateSim(this.value, null)" style="width:100%" />
          </div>
          <div style="margin-top:16px">
            <label class="text-sm"><strong>Idade do último backup (RPO):</strong> <span class="mono">${simRpo.toFixed(1)}h</span></label><br/>
            <input type="range" min="0.5" max="6" step="0.5" value="${simRpo}" oninput="updateSim(null, this.value)" style="width:100%" />
          </div>
        </div>
        <div class="panel card-elevated">
          <h3>Procedimento de recuperação (6 etapas)</h3>
          <ol class="text-sm" style="padding-left:18px;margin-top:12px">
            <li><strong>Backup:</strong> localizar ponto válido dentro do RPO.</li>
            <li><strong>Diagnóstico:</strong> isolar componente com falha.</li>
            <li><strong>Recuperação:</strong> restaurar backup ou executar rollback.</li>
            <li><strong>Validação:</strong> testar fluxos críticos e integridade.</li>
            <li><strong>Comunicação:</strong> alinhar status com o cliente.</li>
            <li><strong>Encerramento:</strong> registrar incidente e alimentar o PDCA.</li>
          </ol>
        </div>
      </div>`;
  } else if (activeLab === "pdca") {
    stage.innerHTML = `
      <div class="grid-2">
        <div class="panel card-elevated">
          <h3>Ciclo PDCA após um incidente (ex.: credencial exposta)</h3>
          <ul class="text-sm" style="padding-left:18px;margin-top:12px">
            <li><strong>P — Plan:</strong> identificar risco de exposição e definir rotação.</li>
            <li><strong>D — Do:</strong> mover segredos para vault e ativar MFA.</li>
            <li><strong>C — Check:</strong> auditar repositórios, logs e acessos.</li>
            <li><strong>A — Act:</strong> criar checklist obrigatório para novos projetos.</li>
          </ul>
        </div>
        <div class="panel card-elevated">
          <h3>6 indicadores simples para acompanhar</h3>
          <ul class="text-sm" style="padding-left:18px;margin-top:12px">
            <li>Número de incidentes por projeto/mês</li>
            <li>Tempo médio para corrigir incidentes</li>
            <li>Percentual de backups com restauração testada</li>
            <li>Percentual de mudanças com revisão</li>
            <li>Dependências críticas desatualizadas</li>
            <li>Disponibilidade e cumprimento de SLA</li>
          </ul>
        </div>
      </div>`;
  } else {
    stage.innerHTML = `
      <div class="grid-2">
        <div class="panel card-elevated">
          <h3>Montador de Cláusula de SLA Simples</h3>
          <div class="form-grid">
            <select id="slaCrit" onchange="updateSla()"><option value="2 horas">Crítico: 2 horas</option><option value="4 horas">Crítico: 4 horas</option></select>
            <select id="slaNorm" onchange="updateSla()"><option value="1 dia útil">Demais: 1 dia útil</option><option value="2 dias úteis">Demais: 2 dias úteis</option></select>
          </div>
          <div class="callout-sky">
            <p id="slaPreview">“Incidentes críticos: resposta em até 2 horas em horário comercial; demais incidentes: resposta em até 1 dia útil. Novas funcionalidades serão tratadas como demanda separada.”</p>
            <button type="button" class="btn btn-primary btn-sm" onclick="copyText('slaPreview', this)">Copiar cláusula</button>
          </div>
        </div>
        <div class="panel card-elevated">
          <h3>Práticas ITIL 4 essenciais</h3>
          <ul class="text-sm" style="padding-left:18px;margin-top:12px">
            <li><strong>Incident Management:</strong> restaurar o serviço rapidamente.</li>
            <li><strong>Problem Management:</strong> eliminar causa raiz de recorrências.</li>
            <li><strong>Change Enablement:</strong> avaliar, testar e registrar mudanças.</li>
            <li><strong>Knowledge Management:</strong> manter Runbook e documentação.</li>
            <li><strong>Supplier Management:</strong> controlar cloud, DNS e APIs.</li>
          </ul>
        </div>
      </div>`;
  }
}
window.setLab = id => { activeLab = id; renderLabs(); };
window.addRisk = e => {
  e.preventDefault();
  RISKS.unshift({ risco: document.getElementById("rName").value, imp: "Alto", prob: "Médio", trat: document.getElementById("rTrat").value, evid: document.getElementById("rEvid").value });
  renderLabs();
};
window.toggleCode = () => { codeSecureView = !codeSecureView; renderLabs(); };
window.updateSim = (rto, rpo) => { if (rto) simRto = parseFloat(rto); if (rpo) simRpo = parseFloat(rpo); renderLabs(); };
window.updateSla = () => {
  const c = document.getElementById("slaCrit").value, n = document.getElementById("slaNorm").value;
  document.getElementById("slaPreview").textContent = `“Incidentes críticos: resposta em até ${c} em horário comercial; demais incidentes: resposta em até ${n}. Novas funcionalidades serão tratadas como demanda separada.”`;
};

// Fluxo & Entrega
function renderFlow() {
  const tabs = [["fases", "Fluxo de 9 Fases"], ["docs", "Documentação & LGPD"], ["entrega", "Pacote & Responsabilidades"]];
  document.getElementById("flowTabs").innerHTML = tabs.map(([id, label]) => `<button type="button" class="${activeFlow === id ? "active" : ""}" onclick="setFlow('${id}')">${label}</button>`).join("");
  const el = document.getElementById("flowStage");
  if (activeFlow === "fases") {
    el.innerHTML = `<div class="panel card-elevated"><table><thead><tr><th>Fase</th><th>Entregáveis / Evidências</th></tr></thead><tbody>
      <tr><td>1. Descoberta</td><td>Escopo, requisitos, usuários, dados, integrações e criticidade.</td></tr>
      <tr><td>2. Análise de riscos</td><td>Ativos, ameaças, impactos e controles prioritários.</td></tr>
      <tr><td>3. Arquitetura</td><td>Diagrama, ambientes, autenticação, banco, backup e dependências.</td></tr>
      <tr><td>4. Desenvolvimento</td><td>Git, branches, revisão, testes, tratamento de erros e código seguro.</td></tr>
      <tr><td>5. Homologação</td><td>Critérios de aceite, testes funcionais e verificações de segurança.</td></tr>
      <tr><td>6. Deploy</td><td>Checklist, backup pré-deploy, versionamento e possibilidade de rollback.</td></tr>
      <tr><td>7. Operação</td><td>Monitoramento, logs, suporte, incidentes e mudanças.</td></tr>
      <tr><td>8. Continuidade</td><td>PCN, RTO/RPO, backup e teste de restauração.</td></tr>
      <tr><td>9. Melhoria</td><td>PDCA, métricas, retrospectiva e atualização da documentação.</td></tr>
    </tbody></table></div>`;
  } else if (activeFlow === "docs") {
    el.innerHTML = `<div class="grid-2"><div class="panel card-elevated"><table><thead><tr><th>Documento</th><th>Conteúdo mínimo</th></tr></thead><tbody>
      <tr><td><strong>README</strong></td><td>Objetivo, requisitos, instalação, execução e estrutura.</td></tr>
      <tr><td><strong>Arquitetura</strong></td><td>Componentes, integrações, fluxos e dependências.</td></tr>
      <tr><td><strong>Inventário</strong></td><td>Serviços, domínios, bancos, APIs e responsáveis.</td></tr>
      <tr><td><strong>Acessos</strong></td><td>Quem possui acesso e nível (nunca senhas em texto aberto).</td></tr>
      <tr><td><strong>Backup/restore</strong></td><td>Periodicidade, retenção, local e procedimento de restauração.</td></tr>
      <tr><td><strong>Runbook / PCN</strong></td><td>Passos operacionais, prioridades, RTO/RPO e contatos.</td></tr>
    </tbody></table></div><div class="panel card-elevated"><div class="callout-warn" style="margin-top:0"><strong>Regra de ouro para credenciais:</strong> nunca coloque senhas ou tokens no Git nem envie por mensagens comuns. Se exposto, revogue, investigue e registre como incidente.</div><div class="callout-sky"><strong>Proteção de dados (LGPD):</strong> defina com o cliente quais dados são coletados, por quê, por quanto tempo e quem acessa.</div></div></div>`;
  } else {
    el.innerHTML = `<div class="panel card-elevated"><table><thead><tr><th>Atividade</th><th>Freelancer</th><th>Cliente</th></tr></thead><tbody>
      <tr><td>Desenvolvimento</td><td>Responsável</td><td>Aprova requisitos</td></tr>
      <tr><td>Infra / cloud</td><td>Configura ou orienta</td><td>Define conta/responsabilidade contratual</td></tr>
      <tr><td>Dados de negócio</td><td>Implementa conforme requisitos</td><td>Responsável pelo conteúdo e uso</td></tr>
      <tr><td>Backup</td><td>Configura/testa quando contratado</td><td>Define retenção e responsabilidade</td></tr>
      <tr><td>Suporte</td><td>Conforme SLA</td><td>Abre chamados com informações necessárias</td></tr>
      <tr><td>Segurança</td><td>Implementa controles acordados</td><td>Aprova riscos e acessos sob sua gestão</td></tr>
      <tr><td>Mudanças</td><td>Avalia impacto e executa</td><td>Aprova mudanças fora do escopo</td></tr>
    </tbody></table></div>`;
  }
}
window.setFlow = id => { activeFlow = id; renderFlow(); };

// Checklist Mestre
function renderChecklist() {
  const filters = [["all", "Todos (20)"], ["seg", "Segurança"], ["cont", "Continuidade"], ["mel", "Melhoria"], ["serv", "Serviço"]];
  document.getElementById("checklistFilters").innerHTML = filters.map(([id, l]) => `<button type="button" class="${checkFilter === id ? "active" : ""}" onclick="setFilter('${id}')">${l}</button>`).join("");
  const items = MASTER_ITEMS.map((item, i) => ({ id: "c" + i, text: item[0], cat: item[1], ref: item[2] }));
  const visible = checkFilter === "all" ? items : items.filter(x => x.cat === checkFilter);
  const pct = Math.round((checkedIds.length / MASTER_ITEMS.length) * 100);
  document.getElementById("checklistScore").textContent = `${checkedIds.length}/20`;
  document.getElementById("checklistPct").textContent = `${pct}% concluído`;
  document.getElementById("checklistBar").style.width = `${pct}%`;
  document.getElementById("checklistGrid").innerHTML = visible.map(x => {
    const on = checkedIds.includes(x.id);
    return `<button type="button" class="check-item ${on ? "checked" : ""}" onclick="toggleCheck('${x.id}')"><span>${on ? "☑" : "☐"}</span><span><strong>${x.text}</strong><small>${x.ref}</small></span></button>`;
  }).join("");
}
window.setFilter = f => { checkFilter = f; renderChecklist(); };
window.toggleCheck = id => {
  checkedIds = checkedIds.includes(id) ? checkedIds.filter(x => x !== id) : [...checkedIds, id];
  localStorage.setItem("vertice_check", JSON.stringify(checkedIds));
  renderChecklist();
};
document.getElementById("resetChecklistBtn").onclick = () => { checkedIds = []; localStorage.setItem("vertice_check", "[]"); renderChecklist(); };
document.getElementById("copyMarkdownBtn").onclick = function () {
  const md = MASTER_ITEMS.map((it, i) => `- [${checkedIds.includes("c" + i) ? "x" : " "}] ${it[0]} (${it[2]})`).join("\n");
  navigator.clipboard?.writeText("# Checklist Mestre (Vértice)\n\n" + md);
  this.textContent = "Markdown copiado!";
  setTimeout(() => (this.textContent = "Copiar Markdown"), 1800);
};
document.getElementById("copyPitchBtn").onclick = function () { copyText("valuePitchText", this); };
window.copyText = (elId, btn) => {
  navigator.clipboard?.writeText(document.getElementById(elId).textContent.trim());
  const old = btn.textContent;
  btn.textContent = "Copiado!";
  setTimeout(() => (btn.textContent = old), 1800);
};

// Quiz
function renderQuiz() {
  const answeredCount = Object.keys(quizAnswers).length;
  document.getElementById("quizProgressLabel").textContent = `${answeredCount}/${QUIZ.length} respondidas`;
  document.getElementById("quizNavDots").innerHTML = QUIZ.map((q, i) => {
    const a = quizAnswers[i];
    const cls = i === quizIdx ? "current" : a !== undefined ? (a === q.ok ? "ok" : "err") : "";
    return `<button type="button" class="${cls}" onclick="goQuiz(${i})">${i + 1}</button>`;
  }).join("");

  const cur = QUIZ[quizIdx], ans = quizAnswers[quizIdx];
  document.getElementById("quizStage").innerHTML = `
    <div class="mono-meta">${cur.c} · Questão ${quizIdx + 1} de ${QUIZ.length}</div>
    <h3 style="margin-top:10px">${cur.q}</h3>
    <div style="margin-top:14px">${cur.opts.map((o, i) => {
      let cls = "quiz-opt";
      if (ans !== undefined) {
        if (i === cur.ok) cls += " right";
        else if (i === ans) cls += " wrong";
      }
      return `<button type="button" class="${cls}" onclick="ansQuiz(${i})">${o}</button>`;
    }).join("")}</div>
    ${ans !== undefined ? `<div class="callout-sky"><strong>${ans === cur.ok ? "Correto!" : "Atenção:"}</strong> ${cur.exp}</div>` : ""}
  `;
}
window.goQuiz = i => { quizIdx = i; renderQuiz(); };
window.ansQuiz = i => { quizAnswers[quizIdx] = i; renderQuiz(); };

renderLayers();
renderLabs();
renderFlow();
renderChecklist();
renderQuiz();
