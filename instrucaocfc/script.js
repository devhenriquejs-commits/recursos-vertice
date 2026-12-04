const MODULES = [
  {
    id: 1,
    code: '01',
    phase: 'Diagnóstico & Velocidade',
    title: 'Onde o processo estava travando',
    summary: 'Identifique por que leads interessados esfriavam entre o "gostei" da demonstração e o "vamos fechar".',
    objective: 'Eliminar pausas desnecessárias entre etapas comerciais para impedir que o cliente perca o ritmo ou esqueça a proposta.',
    points: [
      'O processo já gerava interesse: abordagem inicial, autorização para demo, envio do modelo e feedback positivo.',
      'O gargalo aparecia entre o "gostei" e o "vamos fechar" por causa de pausas longas: enviar demo, esperar dias, pedir feedback, enviar preço, esperar e só depois marcar reunião.',
      'Cada intervalo vazio aumentava a chance de o cliente esfriar ou simplesmente esquecer.'
    ],
    avoid: 'Deixar dias vazios entre demo, preço e reunião até o cliente esfriar.',
    apply: 'Conectar demo, ajustes, proposta e decisão em uma sequência contínua.',
    rule: 'Quanto maior o número de pausas entre o interesse e a proposta, menor a conversão do pipeline.',
    labType: 'bottleneck'
  },
  {
    id: 2,
    code: '02',
    phase: 'Diagnóstico & Velocidade',
    title: 'Um processo comercial mais rápido',
    summary: 'Cinco ajustes práticos na abordagem, na demonstração e na cadência de follow-up.',
    objective: 'Reduzir esforço antes do contrato e conduzir a conversa para finalização logo após o cliente aprovar a ideia.',
    points: [
      'Na abordagem inicial, vender o resultado para o negócio (presença online, atendimento ou conversão), não apenas "um site".',
      'Quando o cliente aceitar receber uma demonstração, já combinar quando ela será entregue e quando acontecerá o próximo contato.',
      'Não esperar automaticamente 3 dias após cada etapa. Se o cliente estiver engajado, fazer follow-up no dia seguinte ou em até 48 horas.',
      'A demonstração deve ser suficiente para vender a ideia — não construir o projeto inteiro antes do contrato.',
      'Quando o cliente gostar da demo, perguntar primeiro o que ele gostaria de alterar antes de colocar no ar.'
    ],
    avoid: 'Construir o sistema inteiro grátis e esperar 3 dias fixos a cada mensagem.',
    apply: 'Entregar demo enxuta, agendar retorno na hora e perguntar alterações primeiro.',
    rule: 'Demonstração não é entrega final: ela existe para validar a ideia e abrir caminho para o fechamento.',
    labType: 'scripts',
    scripts: [
      {
        label: 'Abordagem orientada a resultado',
        text: 'Olá [Nome], vi uma oportunidade clara de melhorar o atendimento e a conversão da [Empresa] online. Posso preparar uma demonstração rápida para você ver como funcionaria na prática?'
      },
      {
        label: 'Combinando entrega + retorno',
        text: 'Perfeito! Te envio a demonstração amanhã às 10h. Podemos conversar na quinta às 14h para você me dizer o que achou?'
      },
      {
        label: 'Conduzindo para finalização',
        text: 'Que bom que gostou! Antes de colocar esse projeto no ar para o seu negócio, o que você gostaria de alterar ou adaptar?'
      }
    ]
  },
  {
    id: 3,
    code: '03',
    phase: 'Proposta & Reunião',
    title: 'Proposta e opções de pagamento',
    summary: 'Apresente todas as modalidades desde o início para o cliente escolher como contratar.',
    objective: 'Evitar usar mensalidade apenas como defesa quando o cliente acha caro e estruturar indicações pós-fechamento.',
    points: [
      'Apresentar modalidades de pagamento desde o início, em vez de mostrar só implantação e recorrer à mensalidade depois.',
      'Assim, o cliente escolhe o formato mais conveniente, em vez de decidir apenas entre comprar ou não comprar.',
      'Pergunta de fechamento eficiente: "Entre essas opções, qual funciona melhor para você hoje?".',
      'Indicações funcionam melhor como benefício real: quando uma indicação realmente fechar um projeto, o cliente ganha desconto ou benefício.'
    ],
    avoid: 'Esconder modalidades para usar só na objeção de preço ou dar desconto por promessa vaga.',
    apply: 'Apresentar opções juntas e vincular benefício de indicação ao fechamento efetivo.',
    rule: 'Dar opções desloca a decisão de "se vai contratar" para "qual formato funciona melhor hoje".',
    labType: 'scripts',
    scripts: [
      {
        label: 'Pergunta comparativa de fechamento',
        text: 'Temos o modelo com implantação completa ou o formato recorrente com entrada reduzida. Entre essas opções, qual funciona melhor para você hoje?'
      }
    ]
  },
  {
    id: 4,
    code: '04',
    phase: 'Proposta & Reunião',
    title: 'A reunião de fechamento',
    summary: 'Ofereça uma chamada rápida de ~15 minutos assim que o cliente demonstrar interesse na demo.',
    objective: 'Apresentar o projeto ao vivo, validar ajustes, explicar contratação e sair com próximo passo em 9 etapas.',
    points: [
      'A reunião não precisa acontecer só após várias rodadas de mensagens: convide para uma chamada de ~15 minutos logo após o interesse na demo.',
      'Siga o roteiro de 9 passos: 1) entender como trabalha hoje; 2) identificar problema/oportunidade; 3) mostrar demo ligada às necessidades; 4) perguntar o que alterar; 5) confirmar alterações; 6) apresentar modalidades; 7) perguntar qual faz sentido; 8) resolver objeção real; 9) definir próximo passo concreto.'
    ],
    avoid: 'Tentar negociar alterações, valores e contrato inteiro apenas por texto.',
    apply: 'Executar o roteiro objetivo de 9 passos em chamada de 15 minutos.',
    rule: 'Uma chamada de 15 minutos resolve em uma conversa o que levaria semanas de mensagens.',
    labType: 'checklist'
  },
  {
    id: 5,
    code: '05',
    phase: 'Objeções & Fluxo',
    title: 'Quando o cliente diz "vou pensar"',
    summary: 'Evite encerrar com "qualquer coisa estou à disposição". Descubra o que ele precisa avaliar.',
    objective: 'Identificar a objeção oculta e combinar uma data específica para o próximo contato.',
    points: [
      'O "vou pensar" pode esconder: preço, insegurança sobre retorno, necessidade de falar com outra pessoa, falta de entendimento ou falta de interesse.',
      'Descobrir a objeção real permite responder corretamente ao ponto de dúvida.',
      'Se precisar de tempo, combinar uma data específica para o próximo contato. Nunca deixar como "aguardando cliente".'
    ],
    avoid: 'Responder "qualquer coisa me chama" e deixar o lead parado sem data.',
    apply: 'Fazer a pergunta diagnóstica gentil e agendar data exata de retorno.',
    rule: 'Sem saber o que está sendo avaliado e sem data marcada, o "vou pensar" vira silêncio.',
    labType: 'objection'
  },
  {
    id: 6,
    code: '06',
    phase: 'Objeções & Fluxo',
    title: 'CRM orientado ao próximo passo',
    summary: 'Cada lead ativo precisa ter obrigatoriamente: STATUS + PRÓXIMA AÇÃO + DATA.',
    objective: 'Usar o CRM como um trilho operacional em vez de um estacionamento de contatos.',
    points: [
      'Todo card ativo deve responder a três informações principais: STATUS + PRÓXIMA AÇÃO + DATA.',
      'Exemplos: "Proposta enviada → Follow-up → 28/08 às 14h", "Demo enviada → Pedir feedback → amanhã", "Contrato enviado → Verificar assinatura → em 24 horas".',
      'Todo cliente ativo precisa ter um próximo movimento definido.'
    ],
    avoid: 'Usar o CRM como lista estática ou com status vago de "aguardando cliente".',
    apply: 'Exigir ação concreta e data/hora definida em 100% dos leads ativos.',
    rule: 'Fórmula obrigatória no CRM: STATUS + PRÓXIMA AÇÃO + DATA.',
    labType: 'crm-examples'
  },
  {
    id: 7,
    code: '07',
    phase: 'Objeções & Fluxo',
    title: 'Fluxo comercial sugerido',
    summary: 'Concentre as primeiras etapas em poucos dias seguindo o funil de 9 estágios.',
    objective: 'Manter velocidade inicial da prospecção até a tentativa de fechamento e usar follow-ups programados.',
    points: [
      'Sequência do funil: Prospecção → Interessado → Demo → Apresentação → Proposta → Negociação → Contrato → Produção → Publicado.',
      'Meta prática: abordagem no primeiro dia, demonstração em 1 ou 2 dias, apresentação e tentativa de fechamento logo depois.',
      'Se o cliente precisar pensar, seguir com follow-ups programados em vez de esperar indefinidamente.'
    ],
    avoid: 'Levar semanas entre o primeiro contato e a apresentação da solução.',
    apply: 'Executar abordagem no Dia 1, demo em 1–2 dias e reunião na sequência.',
    rule: 'Concentre as primeiras etapas em poucos dias enquanto o interesse está alto.',
    labType: 'pipeline'
  },
  {
    id: 8,
    code: '08',
    phase: 'Contrato & Operação',
    title: 'Clientes que demoram para assinar contrato',
    summary: 'Contrato enviado não significa esperar o cliente lembrar: acione uma régua de acompanhamento.',
    objective: 'Acompanhar a assinatura em marcos objetivos (24h, 48h, 72h e 5–7 dias).',
    points: [
      '24 horas sem assinatura: lembrete leve confirmando o recebimento.',
      '48 horas: perguntar se ficou alguma dúvida no contrato.',
      '72 horas: confirmar objetivamente se ainda pretende prosseguir.',
      '5 a 7 dias parado: retirar da categoria de fechamento iminente e colocar em acompanhamento.'
    ],
    avoid: 'Mandar o contrato e torcer para o cliente lembrar de assinar sozinho.',
    apply: 'Seguir a cadência escalonada de lembrete, dúvida e reclassificação.',
    rule: 'Contrato enviado entra automaticamente no fluxo 24h → 48h → 72h → 5–7 dias.',
    labType: 'contract-delay'
  },
  {
    id: 9,
    code: '09',
    phase: 'Contrato & Operação',
    title: 'Não refazer contrato sem necessidade',
    summary: 'Se o cliente apenas demorou para assinar e as condições continuam válidas, não recrie o contrato.',
    objective: 'Separar data de emissão, data de assinatura e data efetiva de início do serviço.',
    points: [
      'Não é necessário recriar o contrato toda vez que o cliente atrasa a assinatura se as condições continuam válidas.',
      'Separe no documento: data de emissão, data de assinatura e data efetiva de início do serviço.',
      'Gere uma nova versão somente quando houver mudança real nas condições, valores, escopo ou informações contratuais relevantes.'
    ],
    avoid: 'Recriar PDFs inteiros toda semana só para atualizar a data do cabeçalho.',
    apply: 'Manter datas separadas e versionar apenas se mudar escopo, valor ou condição.',
    rule: 'Só emita nova versão contratual quando houver alteração real de termos.',
    labType: 'contract-version'
  },
  {
    id: 10,
    code: '10',
    phase: 'Contrato & Operação',
    title: '"Vou fechar" ainda não é venda fechada',
    summary: 'Separe promessa verbal de formalização real antes de iniciar o desenvolvimento definitivo.',
    objective: 'Controlar a transição entre proposta aceita, contrato enviado, assinado, pagamento confirmado e fechado.',
    points: [
      'Etapas obrigatórias: Interessado → Proposta aceita → Contrato enviado → Contrato assinado → Pagamento confirmado → Fechado.',
      'Enquanto existir somente promessa de assinatura, o negócio continua sendo fechamento em andamento.',
      'O desenvolvimento definitivo começa conforme condição contratual, normalmente após formalização e pagamento ou entrada combinados.'
    ],
    avoid: 'Iniciar produção definitiva ou contar venda fechada apenas por promessa verbal.',
    apply: 'Exigir contrato assinado e pagamento confirmado antes de marcar como Fechado.',
    rule: 'Promessa de assinatura não libera produção; formalização + entrada fecham a venda.',
    labType: 'none'
  },
  {
    id: 11,
    code: '11',
    phase: 'Contrato & Operação',
    title: 'Controle de contrato e pagamento no CRM',
    summary: 'Acompanhe separadamente contrato e pagamento com transições automáticas de lembrete.',
    objective: 'Evitar projetos liberados sem pagamento e encerrar lembretes de assinatura no momento certo.',
    points: [
      'Após a assinatura, o status vira: "Contrato assinado - pagamento pendente".',
      'Após a confirmação do pagamento, passa para: "Pagamento confirmado - projeto liberado".',
      'Quando o contrato é enviado, cria-se o próximo follow-up; quando assinado, os lembretes de assinatura são encerrados e o próximo passo vira o pagamento.'
    ],
    avoid: 'Misturar status de assinatura e pagamento no mesmo campo sem controle.',
    apply: 'Separar os dois marcos e encerrar lembretes de assinatura assim que assinar.',
    rule: 'Assinatura encerra cobrança de assinatura e abre confirmação de pagamento.',
    labType: 'crm-states'
  },
  {
    id: 12,
    code: '12',
    phase: 'Contrato & Operação',
    title: 'Regra prática para o dia a dia',
    summary: 'Nenhum cliente ativo deve ficar sem próximo passo.',
    objective: 'Garantir resposta imediata ao fim de qualquer conversa: "O que acontece agora e quando?".',
    points: [
      'Ao terminar qualquer conversa comercial, responda: "O que acontece agora e quando?".',
      'Ações possíveis: enviar demonstração, realizar reunião, mandar proposta, cobrar feedback, enviar contrato, verificar assinatura, confirmar pagamento ou iniciar produção.',
      'Objetivo final: reduzir o tempo entre interesse e decisão, sem pressionar o cliente e sem deixar oportunidades esfriarem.'
    ],
    avoid: 'Encerrar qualquer atendimento sem ação futura e sem data marcada.',
    apply: 'Registrar imediatamente qual ação acontece em seguida e quando.',
    rule: 'Nenhum cliente ativo deve ficar sem próximo passo.',
    labType: 'daily-rule'
  }
];

const EXAM_QUESTIONS = [
  {
    id: 1,
    ref: 'Módulo 01',
    question: 'Onde surgia o principal gargalo que fazia os clientes esfriarem no processo comercial?',
    options: [
      'Na falta de interesse durante a abordagem inicial.',
      'Entre o "gostei" da demonstração e o "vamos fechar", devido às pausas longas entre etapas.',
      'Após a publicação do projeto no ar.',
      'Na criação da marca do cliente.'
    ],
    correct: 1,
    explanation: 'O processo já gerava interesse, mas perdia ritmo entre o "gostei" e o "vamos fechar" por causa de intervalos vazios entre demo, feedback, preço e reunião.'
  },
  {
    id: 2,
    ref: 'Módulo 02',
    question: 'Quando o cliente aceita receber uma demonstração, o que deve ser feito imediatamente?',
    options: [
      'Construir o sistema inteiro antes do contrato.',
      'Enviar sem data de retorno e esperar 3 dias.',
      'Combinar quando a demo será entregue e quando acontecerá o próximo contato.',
      'Pedir pagamento integral antes da demo.'
    ],
    correct: 2,
    explanation: 'A demo deve ser suficiente para vender a ideia e já sair com entrega e próximo contato combinados.'
  },
  {
    id: 3,
    ref: 'Módulo 03',
    question: 'Por que apresentar todas as modalidades de pagamento desde o início da proposta?',
    options: [
      'Para o cliente escolher o formato mais conveniente, em vez de decidir apenas entre comprar ou não comprar.',
      'Para esconder o valor de implantação.',
      'Para dispensar o contrato.',
      'Para evitar follow-up.'
    ],
    correct: 0,
    explanation: 'Mostrar as opções desde o início permite perguntar "Entre essas opções, qual funciona melhor para você hoje?".'
  },
  {
    id: 4,
    ref: 'Módulo 04',
    question: 'Na reunião rápida (~15 min), o que perguntar logo após mostrar a demonstração ligada às necessidades do cliente?',
    options: [
      'Qual o CNPJ do fornecedor antigo.',
      'O que ele gostaria de alterar antes de colocar o projeto no ar.',
      'Se ele quer cancelar a reunião.',
      'Quantos funcionários ele teve no ano passado.'
    ],
    correct: 1,
    explanation: 'Perguntar o que o cliente gostaria de alterar envolve ele no projeto e conduz naturalmente para as modalidades de contratação.'
  },
  {
    id: 5,
    ref: 'Módulo 05',
    question: 'Ao ouvir "vou pensar", qual a conduta correta?',
    options: [
      'Dizer "qualquer coisa estou à disposição" e encerrar.',
      'Marcar no CRM como "aguardando cliente" sem data.',
      'Descobrir o que precisa avaliar (investimento, projeto ou momento) e combinar data específica para retorno.',
      'Refazer o contrato na hora.'
    ],
    correct: 2,
    explanation: 'Entender a objeção real por trás do "vou pensar" e definir uma data evita que o lead desapareça.'
  },
  {
    id: 6,
    ref: 'Módulo 06',
    question: 'Quais são os 3 campos principais que todo lead ativo deve ter no CRM?',
    options: [
      'Nome + Telefone + E-mail.',
      'Status + Próxima Ação + Data.',
      'Logo + Briefing + Senha.',
      'Prospecção + Publicado + Nota fiscal.'
    ],
    correct: 1,
    explanation: 'O CRM funciona como um trilho quando todo lead ativo possui Status + Próxima Ação + Data.'
  },
  {
    id: 7,
    ref: 'Módulo 08',
    question: 'Com 48 horas de contrato enviado sem assinatura, qual a ação da régua?',
    options: [
      'Excluir o cliente do CRM.',
      'Perguntar se ficou alguma dúvida no contrato.',
      'Iniciar o desenvolvimento definitivo.',
      'Recriar o contrato com nova numeração.'
    ],
    correct: 1,
    explanation: 'A cadência é: 24h lembrete leve; 48h perguntar dúvidas no contrato; 72h confirmar prosseguimento; 5–7 dias mover para acompanhamento.'
  },
  {
    id: 8,
    ref: 'Módulo 09',
    question: 'Quando é realmente necessário gerar uma nova versão do contrato?',
    options: [
      'Sempre que passar de 24 horas sem assinatura.',
      'Somente quando houver mudança real nas condições, valores, escopo ou dados relevantes.',
      'Toda sexta-feira.',
      'Nunca, em hipótese alguma.'
    ],
    correct: 1,
    explanation: 'Separando data de emissão, assinatura e início efetivo, só se cria nova versão se mudar escopo, valores ou condições.'
  },
  {
    id: 9,
    ref: 'Módulos 10 e 11',
    question: 'Qual sequência de status no CRM separa corretamente assinatura e pagamento?',
    options: [
      'Contrato assinado - pagamento pendente → Pagamento confirmado - projeto liberado.',
      'Vou fechar → Produção iniciada → Contrato enviado.',
      'Demo enviada → Projeto liberado → Proposta aceita.',
      'Aguardando cliente → Fechado.'
    ],
    correct: 0,
    explanation: 'Assinar encerra lembretes de assinatura e coloca em "Contrato assinado - pagamento pendente"; o pagamento libera o projeto.'
  },
  {
    id: 10,
    ref: 'Módulo 12',
    question: 'Qual é a regra prática diária ao terminar qualquer conversa comercial?',
    options: [
      'Esperar o cliente chamar quando puder.',
      'Nenhum cliente ativo deve ficar sem próximo passo: responder "O que acontece agora e quando?".',
      'Enviar PDF de 20 páginas sem explicar.',
      'Encerrar o atendimento sem registrar data.'
    ],
    correct: 1,
    explanation: 'Sempre definir o que acontece agora e quando mantém o ritmo entre interesse e decisão sem pressionar o cliente.'
  }
];

const STORAGE_KEY = 'vertice_pure_completed_v1';
let activeModuleId = 1;
let viewMode = 'step';
let completedIds = [];
let checkedCallSteps = [1, 2, 3];
let selectedObjection = 0;
let selectedPipeline = 0;
let selectedDelay = 0;
let contractHasChanges = false;
let crmStateStep = 'sent';
let selectedDailyAction = 'Realizar reunião de 15 min';

let crmLeads = [
  {
    id: 'l1',
    client: 'Clínica Horizonte',
    project: 'Site + Agendamento',
    status: 'Demo enviada',
    action: 'Pedir feedback e propor chamada 15 min',
    date: 'Amanhã · 10h',
    reminders: false
  },
  {
    id: 'l2',
    client: 'LogiTech Transportes',
    project: 'Sistema de cotação web',
    status: 'Contrato enviado',
    action: 'Verificar assinatura (lembrete 24h)',
    date: 'Em 24 horas',
    reminders: true
  },
  {
    id: 'l3',
    client: 'Estúdio Nexo',
    project: 'Portal institucional',
    status: 'Contrato assinado - pagamento pendente',
    action: 'Confirmar pagamento da entrada',
    date: 'Hoje · 17h',
    reminders: false
  }
];

let examPhase = 'intro';
let examIndex = 0;
let examSelected = null;
let examConfirmed = false;
let examAnswers = {};

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (Array.isArray(saved)) completedIds = saved;
} catch {}

function saveCompleted() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
  } catch {}
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function scrollToStageTop() {
  const el = document.getElementById('stage-top');
  if (el) {
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

function selectModule(id, shouldScroll = true) {
  activeModuleId = id;
  const mobileList = document.getElementById('mobile-index-list');
  const toggleBtn = document.getElementById('mobile-index-toggle');
  if (mobileList && toggleBtn) {
    mobileList.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.getElementById('mobile-toggle-hint').textContent = 'Todos os módulos ▾';
  }
  renderGuide();
  if (shouldScroll) scrollToStageTop();
}

function toggleComplete(id) {
  if (completedIds.includes(id)) {
    completedIds = completedIds.filter((x) => x !== id);
  } else {
    completedIds.push(id);
  }
  saveCompleted();
  renderGuide();
}

function renderLab(mod) {
  if (mod.labType === 'bottleneck') {
    return `
      <div class="lab-wrap">
        <h4>Comparativo: Onde esfriava vs. Fluxo Contínuo</h4>
        <div class="two-col-grid">
          <div class="box-avoid">
            <p class="muted-small" style="color:#fda4af;font-weight:600">Fluxo fragmentado</p>
            <p style="font-size:13px;margin-top:8px">Envia demo → espera dias → pede feedback → envia preço → espera → negocia mensalidade → só depois marca reunião.</p>
          </div>
          <div class="box-apply">
            <p class="muted-small" style="color:#6ee7b7;font-weight:600">Fluxo contínuo Vértice</p>
            <p style="font-size:13px;margin-top:8px">Abordagem de resultado → demo enxuta com retorno marcado → chamada de 15 min → ajustes + modalidades → próximo passo no CRM.</p>
          </div>
        </div>
      </div>`;
  }

  if (mod.labType === 'scripts' && mod.scripts) {
    return `
      <div class="lab-wrap">
        <h4>Modelos prontos de mensagem</h4>
        ${mod.scripts
          .map(
            (s, idx) => `
          <div class="box-dark">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
              <strong style="font-size:13px">${escapeHtml(s.label)}</strong>
              <button type="button" class="btn btn-secondary btn-sm copy-script-btn" data-script="${escapeHtml(s.text)}" data-idx="${idx}">Copiar modelo</button>
            </div>
            <p class="script-quote">“${escapeHtml(s.text)}”</p>
          </div>`
          )
          .join('')}
      </div>`;
  }

  if (mod.labType === 'checklist') {
    const steps = [
      'Entender como trabalha hoje',
      'Identificar principal problema',
      'Mostrar demo ligada às necessidades',
      'Perguntar o que gostaria de alterar',
      'Confirmar as alterações',
      'Apresentar modalidades de contratação',
      'Perguntar qual faz mais sentido',
      'Resolver objeção real',
      'Definir próximo passo concreto'
    ];
    return `
      <div class="lab-wrap">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h4>Checklist interativo da chamada de 15 min</h4>
          <span class="progress-text">${checkedCallSteps.length}/9 marcadas</span>
        </div>
        <div class="lab-tabs">
          ${steps
            .map((t, i) => {
              const n = i + 1;
              const active = checkedCallSteps.includes(n);
              return `<button type="button" class="lab-tab-btn call-step-btn ${active ? 'active' : ''}" data-step="${n}">0${n}. ${escapeHtml(t)}</button>`;
            })
            .join('')}
        </div>
      </div>`;
  }

  if (mod.labType === 'objection') {
    const items = [
      { label: 'Preço', tip: 'Retome as modalidades de pagamento e alinhe entrada ou formato recorrente viável.' },
      { label: 'Insegurança sobre retorno', tip: 'Conecte os recursos da demo diretamente ao ganho de atendimento ou conversão.' },
      { label: 'Falar com outra pessoa', tip: 'Envie resumo objetivo com opções e agende data certa de retorno.' },
      { label: 'Falta de entendimento', tip: 'Esclareça escopo, alterações inclusas e prazo de liberação.' },
      { label: 'Falta de interesse', tip: 'Evita insistência sem retorno e libera espaço no pipeline.' }
    ];
    const current = items[selectedObjection];
    return `
      <div class="lab-wrap">
        <h4>Decodificador do “Vou pensar”</h4>
        <div class="lab-tabs">
          ${items
            .map(
              (o, i) =>
                `<button type="button" class="lab-tab-btn obj-btn ${i === selectedObjection ? 'active' : ''}" data-idx="${i}">${escapeHtml(o.label)}</button>`
            )
            .join('')}
        </div>
        <div class="box-dark">
          <p style="font-size:13px">${escapeHtml(current.tip)}</p>
          <p class="script-quote">“Claro. Só para eu entender e não ficar te chamando sem necessidade: o que você gostaria de avaliar melhor, o investimento, o projeto em si ou se é o momento certo?”</p>
        </div>
      </div>`;
  }

  if (mod.labType === 'crm-examples') {
    return `
      <div class="lab-wrap">
        <h4>Exemplos práticos (STATUS + PRÓXIMA AÇÃO + DATA)</h4>
        <div class="box-dark" style="font-size:13px;display:grid;gap:8px">
          <p><strong>Proposta enviada</strong> → Follow-up → <span style="color:#34d399">28/08 às 14h</span></p>
          <p><strong>Demo enviada</strong> → Pedir feedback → <span style="color:#34d399">Amanhã</span></p>
          <p><strong>Contrato enviado</strong> → Verificar assinatura → <span style="color:#34d399">Em 24 horas</span></p>
        </div>
      </div>`;
  }

  if (mod.labType === 'pipeline') {
    const stages = ['Prospecção', 'Interessado', 'Demo', 'Apresentação', 'Proposta', 'Negociação', 'Contrato', 'Produção', 'Publicado'];
    const notes = [
      'Dia 1: vender resultado para o negócio, não apenas um site.',
      'Dia 1: combinar entrega da demo e próximo contato.',
      '1–2 dias: demo enxuta suficiente para vender a ideia.',
      'Até 48h: chamada rápida de 15 min e levantar alterações.',
      'Na chamada: apresentar modalidades e perguntar qual funciona melhor.',
      'Follow-up programado para resolver objeção real com data.',
      'Régua 24h / 48h / 72h até assinatura e pagamento.',
      'Desenvolvimento definitivo somente após formalização e entrada.',
      'Projeto no ar e indicações ativas com benefício pós-fechamento.'
    ];
    return `
      <div class="lab-wrap">
        <h4>Inspetor das 9 etapas do fluxo</h4>
        <div class="lab-tabs">
          ${stages
            .map(
              (s, i) =>
                `<button type="button" class="lab-tab-btn pipe-btn ${i === selectedPipeline ? 'active' : ''}" data-idx="${i}">0${i + 1}. ${s}</button>`
            )
            .join('')}
        </div>
        <div class="box-dark"><p style="font-size:13px">${escapeHtml(notes[selectedPipeline])}</p></div>
      </div>`;
  }

  if (mod.labType === 'contract-delay') {
    const delays = [
      { w: '24 horas', d: 'Lembrete leve confirmando recebimento do contrato.' },
      { w: '48 horas', d: 'Perguntar objetivamente se ficou alguma dúvida no contrato.' },
      { w: '72 horas', d: 'Confirmar de forma objetiva se ainda pretende prosseguir.' },
      { w: '5 a 7 dias', d: 'Se continuar parado, retirar de fechamento iminente e mover para acompanhamento.' }
    ];
    return `
      <div class="lab-wrap">
        <h4>Régua de acompanhamento de assinatura</h4>
        <div class="lab-tabs">
          ${delays
            .map(
              (x, i) =>
                `<button type="button" class="lab-tab-btn delay-btn ${i === selectedDelay ? 'active' : ''}" data-idx="${i}">${x.w}</button>`
            )
            .join('')}
        </div>
        <div class="box-dark"><p style="font-size:13px">${escapeHtml(delays[selectedDelay].d)}</p></div>
      </div>`;
  }

  if (mod.labType === 'contract-version') {
    return `
      <div class="lab-wrap">
        <h4>Precisa refazer o contrato?</h4>
        <div class="lab-tabs">
          <button type="button" class="lab-tab-btn ver-btn ${!contractHasChanges ? 'active' : ''}" data-val="no">Apenas demorou para assinar</button>
          <button type="button" class="lab-tab-btn ver-btn ${contractHasChanges ? 'active' : ''}" data-val="yes">Mudou valor, escopo ou condição</button>
        </div>
        <div class="box-dark">
          <p style="font-size:13px">${
            contractHasChanges
              ? 'Emita uma nova versão do contrato porque houve alteração real nos termos.'
              : 'Não recrie o contrato: apenas separe data de emissão, data de assinatura e data efetiva de início do serviço.'
          }</p>
        </div>
      </div>`;
  }

  if (mod.labType === 'crm-states') {
    const map = {
      sent: 'Contrato enviado → sistema cria automaticamente o próximo follow-up de assinatura.',
      signed: 'Contrato assinado - pagamento pendente → lembretes de assinatura são encerrados; próximo passo vira pagamento.',
      paid: 'Pagamento confirmado - projeto liberado → formalização concluída e produção liberada.'
    };
    return `
      <div class="lab-wrap">
        <h4>Estados de contrato e pagamento</h4>
        <div class="lab-tabs">
          <button type="button" class="lab-tab-btn state-btn ${crmStateStep === 'sent' ? 'active' : ''}" data-st="sent">1. Contrato enviado</button>
          <button type="button" class="lab-tab-btn state-btn ${crmStateStep === 'signed' ? 'active' : ''}" data-st="signed">2. Contrato assinado</button>
          <button type="button" class="lab-tab-btn state-btn ${crmStateStep === 'paid' ? 'active' : ''}" data-st="paid">3. Pagamento confirmado</button>
        </div>
        <div class="box-dark"><p style="font-size:13px">${escapeHtml(map[crmStateStep])}</p></div>
      </div>`;
  }

  if (mod.labType === 'daily-rule') {
    const actions = [
      'Enviar demonstração',
      'Realizar reunião de 15 min',
      'Mandar proposta',
      'Cobrar feedback',
      'Enviar contrato',
      'Verificar assinatura',
      'Confirmar pagamento',
      'Iniciar produção'
    ];
    return `
      <div class="lab-wrap">
        <h4>Pergunta final: “O que acontece agora e quando?”</h4>
        <div class="lab-tabs">
          ${actions
            .map(
              (a) =>
                `<button type="button" class="lab-tab-btn daily-btn ${selectedDailyAction === a ? 'active' : ''}" data-act="${escapeHtml(a)}">${escapeHtml(a)}</button>`
            )
            .join('')}
        </div>
        <div class="box-apply"><p style="font-size:13px">Próximo passo selecionado para registrar com data no CRM: <strong>${escapeHtml(selectedDailyAction)}</strong></p></div>
      </div>`;
  }

  return '';
}

function renderModuleCard(mod, showNav) {
  const isDone = completedIds.includes(mod.id);
  return `
    <article class="module-card">
      <div class="module-head">
        <div>
          <p class="kicker">Módulo ${mod.code} · ${escapeHtml(mod.phase)}</p>
          <h3 class="module-title">${mod.code}. ${escapeHtml(mod.title)}</h3>
          <p class="module-summary">${escapeHtml(mod.summary)}</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm toggle-done-btn" data-id="${mod.id}">
          ${isDone ? '✓ Etapa concluída' : 'Marcar como concluída'}
        </button>
      </div>

      <div class="module-body">
        <div class="box-dark">
          <p class="muted-small" style="font-weight:600">Objetivo da etapa</p>
          <p style="margin-top:6px;font-size:14px">${escapeHtml(mod.objective)}</p>
        </div>

        <div>
          <h4 style="font-size:14px">Instruções práticas passo a passo</h4>
          <ul class="points-list">
            ${mod.points
              .map(
                (p, i) => `
              <li>
                <span class="point-num">${String(i + 1).padStart(2, '0')}.</span>
                <span>${escapeHtml(p)}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>

        <div class="two-col-grid">
          <div class="box-avoid">
            <p class="muted-small" style="color:#fda4af;font-weight:600">O que evitar</p>
            <p style="margin-top:6px;font-size:14px">${escapeHtml(mod.avoid)}</p>
          </div>
          <div class="box-apply">
            <p class="muted-small" style="color:#6ee7b7;font-weight:600">Como aplicar</p>
            <p style="margin-top:6px;font-size:14px">${escapeHtml(mod.apply)}</p>
          </div>
        </div>

        <div class="box-rule">
          <p class="muted-small" style="color:#7dd3fc;font-weight:600">Regra de ouro</p>
          <p style="margin-top:6px;font-size:14px;font-weight:600">${escapeHtml(mod.rule)}</p>
        </div>

        ${renderLab(mod)}
      </div>

      ${
        showNav
          ? `
        <div class="module-nav-footer">
          <button type="button" class="btn btn-secondary" id="prev-mod-btn" ${mod.id <= 1 ? 'disabled' : ''}>
            ← Passo Anterior
          </button>
          <span class="module-counter-desktop">Módulo ${mod.code} de 12</span>
          <button type="button" class="btn btn-primary" id="next-mod-btn" ${mod.id >= MODULES.length ? 'disabled' : ''}>
            Próximo Passo →
          </button>
          <span class="module-counter-mobile">Módulo ${mod.code} de 12</span>
        </div>`
          : ''
      }
    </article>`;
}

function renderSidebarList() {
  const phases = [...new Set(MODULES.map((m) => m.phase))];
  return phases
    .map(
      (phase) => `
      <div class="phase-group">
        <p class="phase-title">${escapeHtml(phase)}</p>
        ${MODULES.filter((m) => m.phase === phase)
          .map(
            (m) => `
          <button type="button" class="sidebar-btn ${m.id === activeModuleId ? 'active' : ''}" data-mod="${m.id}">
            <span class="sidebar-btn-left">
              <span class="sidebar-code">${m.code}.</span>
              <span class="sidebar-label">${escapeHtml(m.title)}</span>
            </span>
            ${completedIds.includes(m.id) ? '<span class="done-mark">✓</span>' : ''}
          </button>`
          )
          .join('')}
      </div>`
    )
    .join('');
}

function renderGuide() {
  const pct = Math.round((completedIds.length / MODULES.length) * 100);
  document.getElementById('progress-text').textContent = `${completedIds.length}/12 concluídos (${pct}%)`;
  document.getElementById('progress-fill').style.width = `${pct}%`;

  const interactiveWrap = document.getElementById('workbench-interactive');
  const allWrap = document.getElementById('workbench-all');
  const activeMod = MODULES.find((m) => m.id === activeModuleId) || MODULES[0];

  if (viewMode === 'step') {
    interactiveWrap.hidden = false;
    allWrap.hidden = true;

    document.getElementById('mobile-phase-label').textContent = `Navegação rápida · ${activeMod.phase}`;
    document.getElementById('mobile-active-title').textContent = `${activeMod.code}. ${activeMod.title}`;
    document.getElementById('mobile-quick-strip').innerHTML = MODULES.map(
      (m) => `
      <button type="button" class="quick-num-btn ${m.id === activeMod.id ? 'active' : completedIds.includes(m.id) ? 'done' : ''}" data-mod="${m.id}">
        ${m.code}
      </button>`
    ).join('');

    const sidebarHtml = renderSidebarList();
    document.getElementById('mobile-index-list').innerHTML = sidebarHtml;
    document.getElementById('desktop-sidebar').innerHTML = sidebarHtml;
    document.getElementById('active-module-container').innerHTML = renderModuleCard(activeMod, true);
  } else {
    interactiveWrap.hidden = true;
    allWrap.hidden = false;
    allWrap.innerHTML = MODULES.map((m) => renderModuleCard(m, false)).join('');
  }

  bindGuideEvents();
}

function bindGuideEvents() {
  document.querySelectorAll('[data-mod]').forEach((btn) => {
    btn.onclick = () => selectModule(Number(btn.dataset.mod), true);
  });

  document.querySelectorAll('.toggle-done-btn').forEach((btn) => {
    btn.onclick = () => toggleComplete(Number(btn.dataset.id));
  });

  const prevBtn = document.getElementById('prev-mod-btn');
  const nextBtn = document.getElementById('next-mod-btn');
  if (prevBtn) prevBtn.onclick = () => selectModule(Math.max(1, activeModuleId - 1), true);
  if (nextBtn) nextBtn.onclick = () => selectModule(Math.min(MODULES.length, activeModuleId + 1), true);

  document.querySelectorAll('.copy-script-btn').forEach((btn) => {
    btn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.script);
        btn.textContent = '✓ Copiado';
        setTimeout(() => (btn.textContent = 'Copiar modelo'), 1500);
      } catch {}
    };
  });

  document.querySelectorAll('.call-step-btn').forEach((btn) => {
    btn.onclick = () => {
      const s = Number(btn.dataset.step);
      checkedCallSteps = checkedCallSteps.includes(s)
        ? checkedCallSteps.filter((x) => x !== s)
        : [...checkedCallSteps, s];
      renderGuide();
    };
  });

  document.querySelectorAll('.obj-btn').forEach((btn) => {
    btn.onclick = () => {
      selectedObjection = Number(btn.dataset.idx);
      renderGuide();
    };
  });

  document.querySelectorAll('.pipe-btn').forEach((btn) => {
    btn.onclick = () => {
      selectedPipeline = Number(btn.dataset.idx);
      renderGuide();
    };
  });

  document.querySelectorAll('.delay-btn').forEach((btn) => {
    btn.onclick = () => {
      selectedDelay = Number(btn.dataset.idx);
      renderGuide();
    };
  });

  document.querySelectorAll('.ver-btn').forEach((btn) => {
    btn.onclick = () => {
      contractHasChanges = btn.dataset.val === 'yes';
      renderGuide();
    };
  });

  document.querySelectorAll('.state-btn').forEach((btn) => {
    btn.onclick = () => {
      crmStateStep = btn.dataset.st;
      renderGuide();
    };
  });

  document.querySelectorAll('.daily-btn').forEach((btn) => {
    btn.onclick = () => {
      selectedDailyAction = btn.dataset.act;
      renderGuide();
    };
  });
}

function renderCrm() {
  const list = document.getElementById('crm-list');
  list.innerHTML = crmLeads
    .map((lead) => {
      const isReleased = lead.status === 'Pagamento confirmado - projeto liberado';
      const isPendingPay = lead.status === 'Contrato assinado - pagamento pendente';
      const statusColor = isReleased ? '#34d399' : isPendingPay ? '#fbbf24' : '#38bdf8';

      return `
        <div class="crm-item">
          <div style="flex:1">
            <strong style="font-size:14px">${escapeHtml(lead.client)}</strong>
            <span class="muted-small"> · ${escapeHtml(lead.project)}</span>
            <div class="crm-meta">
              <div>Status: <span style="color:${statusColor};font-weight:600">${escapeHtml(lead.status)}</span></div>
              <div>Próxima ação: <span>${escapeHtml(lead.action)}</span></div>
              <div>Data: <span style="font-family:var(--font-mono)">${escapeHtml(lead.date)}</span></div>
            </div>
            <p class="muted-small" style="margin-top:8px">
              ${
                lead.reminders
                  ? 'Lembretes automáticos de assinatura ativos (24h / 48h / 72h).'
                  : isPendingPay
                    ? 'Lembretes de assinatura encerrados · Aguardando confirmação do pagamento.'
                    : isReleased
                      ? 'Formalização e entrada confirmadas · Projeto liberado.'
                      : 'Lead ativo no trilho comercial.'
              }
            </p>
          </div>
          ${
            isReleased
              ? '<span style="color:#34d399;font-size:12px;font-weight:600">✓ Venda Fechada</span>'
              : `<button type="button" class="btn btn-secondary btn-sm advance-crm-btn" data-id="${lead.id}">Avançar Etapa →</button>`
          }
        </div>`;
    })
    .join('');

  document.querySelectorAll('.advance-crm-btn').forEach((btn) => {
    btn.onclick = () => {
      crmLeads = crmLeads.map((l) => {
        if (l.id !== btn.dataset.id) return l;
        if (l.status === 'Demo enviada') {
          return { ...l, status: 'Proposta enviada', action: 'Follow-up das modalidades', date: 'Em até 48h' };
        }
        if (l.status === 'Proposta enviada') {
          return { ...l, status: 'Contrato enviado', action: 'Verificar assinatura (24h)', date: 'Em 24 horas', reminders: true };
        }
        if (l.status === 'Contrato enviado') {
          return { ...l, status: 'Contrato assinado - pagamento pendente', action: 'Confirmar pagamento da entrada', date: 'Hoje · 18h', reminders: false };
        }
        if (l.status === 'Contrato assinado - pagamento pendente') {
          return { ...l, status: 'Pagamento confirmado - projeto liberado', action: 'Iniciar produção definitiva', date: 'Imediato', reminders: false };
        }
        return l;
      });
      renderCrm();
    };
  });
}

function renderExam() {
  const container = document.getElementById('exam-container');

  if (examPhase === 'intro') {
    container.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px">
        <div style="max-width:640px">
          <p class="kicker">Avaliação Opcional · 10 Questões · Correção Comentada</p>
          <h2 style="margin-top:8px">Prova Opcional de Fixação do Método</h2>
          <p class="section-subtitle">
            Quer testar o que aprendeu nos 12 módulos? Esta prova é opcional e traz 10 cenários práticos com explicação imediata em cada resposta.
          </p>
        </div>
        <button type="button" class="btn btn-primary" id="start-exam-btn">Iniciar Prova Opcional</button>
      </div>`;
    document.getElementById('start-exam-btn').onclick = () => {
      examPhase = 'active';
      examIndex = 0;
      examSelected = null;
      examConfirmed = false;
      examAnswers = {};
      renderExam();
    };
    return;
  }

  if (examPhase === 'active') {
    const q = EXAM_QUESTIONS[examIndex];
    container.innerHTML = `
      <div style="max-width:760px;margin:0 auto">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px">
          <div>
            <p class="kicker">Prova Opcional · ${q.ref}</p>
            <p class="muted-small">Questão ${examIndex + 1} de ${EXAM_QUESTIONS.length}</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="quit-exam-btn">Sair</button>
        </div>

        <h3 style="margin-top:20px">${escapeHtml(q.question)}</h3>

        <div class="exam-options">
          ${q.options
            .map((opt, idx) => {
              let cls = 'exam-option-btn';
              if (!examConfirmed && examSelected === idx) cls += ' selected';
              if (examConfirmed && idx === q.correct) cls += ' correct';
              if (examConfirmed && examSelected === idx && idx !== q.correct) cls += ' wrong';
              return `
                <button type="button" class="${cls}" data-opt="${idx}" ${examConfirmed ? 'disabled' : ''}>
                  <strong style="color:var(--accent)">${String.fromCharCode(65 + idx)}.</strong>
                  <span>${escapeHtml(opt)}</span>
                </button>`;
            })
            .join('')}
        </div>

        ${
          examConfirmed
            ? `
          <div class="box-dark" style="margin-top:16px">
            <strong style="color:${examSelected === q.correct ? '#34d399' : '#fbbf24'};font-size:12px">
              ${examSelected === q.correct ? '✓ Resposta correta' : '✕ Resposta incorreta'}
            </strong>
            <p style="margin-top:6px;font-size:14px">${escapeHtml(q.explanation)}</p>
          </div>`
            : ''
        }

        <div style="margin-top:20px;display:flex;justify-content:flex-end">
          ${
            !examConfirmed
              ? `<button type="button" class="btn btn-primary" id="confirm-exam-btn" ${examSelected === null ? 'disabled' : ''}>Confirmar Resposta</button>`
              : `<button type="button" class="btn btn-primary" id="next-exam-btn">${examIndex < EXAM_QUESTIONS.length - 1 ? 'Próxima Questão →' : 'Ver Resultado Final'}</button>`
          }
        </div>
      </div>`;

    document.getElementById('quit-exam-btn').onclick = () => {
      examPhase = 'intro';
      renderExam();
    };
    document.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.onclick = () => {
        examSelected = Number(btn.dataset.opt);
        renderExam();
      };
    });
    const confirmBtn = document.getElementById('confirm-exam-btn');
    if (confirmBtn) {
      confirmBtn.onclick = () => {
        examAnswers[q.id] = examSelected;
        examConfirmed = true;
        renderExam();
      };
    }
    const nextBtn = document.getElementById('next-exam-btn');
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (examIndex < EXAM_QUESTIONS.length - 1) {
          examIndex += 1;
          examSelected = null;
          examConfirmed = false;
        } else {
          examPhase = 'finished';
        }
        renderExam();
      };
    }
    return;
  }

  const hits = EXAM_QUESTIONS.reduce((acc, q) => acc + (examAnswers[q.id] === q.correct ? 1 : 0), 0);
  const pct = Math.round((hits / EXAM_QUESTIONS.length) * 100);
  container.innerHTML = `
    <div style="max-width:760px;margin:0 auto">
      <p class="kicker">Resultado da Prova Opcional</p>
      <h2 style="margin-top:8px">${hits} de ${EXAM_QUESTIONS.length} acertos (${pct}%)</h2>
      <p class="section-subtitle">
        ${pct >= 80 ? 'Excelente domínio do fluxo comercial Vértice.' : 'Bom progresso! Revise os módulos marcados abaixo para fixar os conceitos.'}
      </p>

      <div style="margin-top:20px;display:grid;gap:10px">
        ${EXAM_QUESTIONS.map((q, i) => {
          const ok = examAnswers[q.id] === q.correct;
          return `
            <div class="box-dark" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
              <div>
                <p class="muted-small" style="color:${ok ? '#34d399' : '#fb7185'}">${ok ? '✓ Acertou' : '✕ Errou'} · Questão ${i + 1} (${q.ref})</p>
                <p style="font-size:13px;margin-top:4px">${escapeHtml(q.question)}</p>
              </div>
            </div>`;
        }).join('')}
      </div>

      <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap">
        <button type="button" class="btn btn-primary" id="retry-exam-btn">Refazer Prova</button>
        <button type="button" class="btn btn-secondary" id="back-guide-btn">Voltar ao Guia</button>
      </div>
    </div>`;

  document.getElementById('retry-exam-btn').onclick = () => {
    examPhase = 'active';
    examIndex = 0;
    examSelected = null;
    examConfirmed = false;
    examAnswers = {};
    renderExam();
  };
  document.getElementById('back-guide-btn').onclick = () => selectModule(1, true);
}

// Eventos globais
document.getElementById('mobile-menu-btn').onclick = () => {
  const drawer = document.getElementById('mobile-drawer');
  const btn = document.getElementById('mobile-menu-btn');
  drawer.hidden = !drawer.hidden;
  btn.setAttribute('aria-expanded', String(!drawer.hidden));
};

document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.onclick = () => {
    document.getElementById('mobile-drawer').hidden = true;
    document.getElementById('mobile-menu-btn').setAttribute('aria-expanded', 'false');
  };
});

const goStart = () => {
  document.getElementById('mobile-drawer').hidden = true;
  selectModule(1, true);
};
document.getElementById('header-start-btn').onclick = goStart;
document.getElementById('mobile-start-btn').onclick = goStart;
document.getElementById('hero-start-btn').onclick = goStart;

document.getElementById('mode-step-btn').onclick = () => {
  viewMode = 'step';
  document.getElementById('mode-step-btn').classList.add('active');
  document.getElementById('mode-all-btn').classList.remove('active');
  renderGuide();
};

document.getElementById('mode-all-btn').onclick = () => {
  viewMode = 'all';
  document.getElementById('mode-all-btn').classList.add('active');
  document.getElementById('mode-step-btn').classList.remove('active');
  renderGuide();
};

document.getElementById('mobile-index-toggle').onclick = () => {
  const list = document.getElementById('mobile-index-list');
  const btn = document.getElementById('mobile-index-toggle');
  list.hidden = !list.hidden;
  btn.setAttribute('aria-expanded', String(!list.hidden));
  document.getElementById('mobile-toggle-hint').textContent = list.hidden
    ? 'Todos os módulos ▾'
    : 'Fechar lista ▴';
};

document.getElementById('crm-form').onsubmit = (e) => {
  e.preventDefault();
  const client = document.getElementById('crm-client').value.trim();
  const project = document.getElementById('crm-project').value.trim() || 'Projeto Web / Sistema';
  const status = document.getElementById('crm-status').value;
  const action = document.getElementById('crm-action').value.trim();
  const date = document.getElementById('crm-date').value.trim();
  const errBox = document.getElementById('crm-error');

  if (!client) {
    errBox.textContent = 'Informe o nome do cliente ou empresa.';
    errBox.hidden = false;
    return;
  }
  if (!action || !date || action.toLowerCase().includes('aguardando cliente')) {
    errBox.textContent =
      'Bloqueado pela Regra 12: Nenhum cliente ativo pode ficar sem PRÓXIMA AÇÃO e DATA definidas (evite "aguardando cliente").';
    errBox.hidden = false;
    return;
  }

  errBox.hidden = true;
  crmLeads.unshift({
    id: `l-${Date.now()}`,
    client,
    project,
    status,
    action,
    date,
    reminders: status === 'Contrato enviado'
  });
  document.getElementById('crm-client').value = '';
  document.getElementById('crm-project').value = '';
  document.getElementById('crm-date').value = '';
  renderCrm();
};

document.getElementById('crm-reset-btn').onclick = () => {
  crmLeads = [
    {
      id: 'l1',
      client: 'Clínica Horizonte',
      project: 'Site + Agendamento',
      status: 'Demo enviada',
      action: 'Pedir feedback e propor chamada 15 min',
      date: 'Amanhã · 10h',
      reminders: false
    },
    {
      id: 'l2',
      client: 'LogiTech Transportes',
      project: 'Sistema de cotação web',
      status: 'Contrato enviado',
      action: 'Verificar assinatura (lembrete 24h)',
      date: 'Em 24 horas',
      reminders: true
    },
    {
      id: 'l3',
      client: 'Estúdio Nexo',
      project: 'Portal institucional',
      status: 'Contrato assinado - pagamento pendente',
      action: 'Confirmar pagamento da entrada',
      date: 'Hoje · 17h',
      reminders: false
    }
  ];
  document.getElementById('crm-error').hidden = true;
  renderCrm();
};

// Inicialização
renderGuide();
renderCrm();
renderExam();
