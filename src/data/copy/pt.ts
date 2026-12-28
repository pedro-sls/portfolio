import type {
  AtlasRoleId,
  ProjectId,
  ToolAreaId,
  ToolSourceId,
  TranslatedToolId,
  jobIds,
} from "@/data/portfolio";
import type { DayMoment } from "@/lib/day";
import type { FlowNodeId } from "@/lib/flow";
import type { Weather } from "@/lib/weather";

type Story = {
  name: string;
  question: string;
  text: string;
  part: string;
  proof: string;
  note: string;
};

type Job = {
  company: string;
  role: string;
  period: string;
  text: string;
  items: string[];
};

export const pt = {
  hero: {
    title: "Faço sistemas conversarem entre si.",
    text: "Sou Pedro Sales, estudante de Engenharia de Software no IFPB, na Paraíba. Construo aplicações web e automações.",
    run: "Executar fluxo",
    running: "Executando",
    dragHint: "Pode arrastar os blocos.",
    hour: {
      label: "Hora em João Pessoa",
      labelNear: "Hora perto de {city}",
      moments: {
        dawn: "amanhecer",
        day: "dia",
        dusk: "entardecer",
        night: "noite",
      } satisfies Record<DayMoment, string>,
    },
    weather: {
      kinds: {
        clear: "céu limpo",
        partly: "poucas nuvens",
        cloudy: "nublado",
        fog: "com neblina",
        rain: "chovendo",
        snow: "nevando",
        storm: "com trovoada",
      } satisfies Record<Weather, string>,
      visit: "{visit}, {weather} perto de {city}",
      bringMine: "Trazer meu céu",
      backToLocal: "Voltar para João Pessoa",
      privacy: "Região estimada pela conexão.",
      source: "Clima por Open-Meteo.com",
    },
    flow: {
      label: "Fluxo da página",
      labels: {
        visit: "Você chegou",
        pedro: "Conhecer Pedro",
        choice: "Escolher",
        projects: "Projetos",
        experience: "Experiência",
        course: "Minicurso",
        contact: "Contato",
      } satisfies Record<FlowNodeId, string>,
      outputs: {
        pedro: "IFPB, Paraíba",
        choice: "4 saídas",
        projects: "3 no ar",
        experience: "2 estágios",
        course: "n8n e IA",
        contact: "E-mail",
      } satisfies Record<Exclude<FlowNodeId, "visit">, string>,
      visit: "{day}, {time}, {device}",
      devices: { touch: "pelo celular", mouse: "pelo computador" },
    },
  },
  projects: {
    heading: "Projetos",
    part: "Minha parte",
    result: "Resultado",
    open: "Abrir {name}",
    code: "Ver código",
    stories: {
      meusaldo: {
        name: "MeuSaldo",
        question: "Quanto ainda posso gastar hoje?",
        text: "Planilha mostra o que já foi. O MeuSaldo separa o que está comprometido e diz quanto sobra por dia. Mexa nos valores: a conta é a mesma do aplicativo.",
        part: "Projeto meu, do banco de dados à tela.",
        proof: "231 testes automatizados, entre banco, regras e navegação real.",
        note: "Demonstração com dados fictícios. Nada é enviado nem salvo.",
      },
      "data-atlas": {
        name: "Data Atlas",
        question: "Por onde começo a estudar dados?",
        text: "Um mapa para quem se perde entre SQL, cargos e ferramentas. Siga o caminho do dado e abra o cargo que combina com você.",
        part: "Projeto meu, do conteúdo ao código.",
        proof: "9 cargos, 14 tecnologias e 19 laboratórios práticos, sem cadastro.",
        note: "Cargos iguais aos do site, etapas com nomes simplificados. Os links abrem o Data Atlas.",
      },
      sira: {
        name: "SIRA",
        question: "Essa sala está livre?",
        text: "Reserva de salas e equipamentos do IFPB, feita em equipe. Peça um horário e depois decida se ele é aprovado, como faz a coordenação.",
        part: "Na primeira versão, fiz o cadastro de salas, a aprovação de novos usuários e a aprovação de reservas.",
        proof: "Trabalho de cinco pessoas para duas disciplinas, hoje no ar.",
        note: "Demonstração com dados fictícios. Nada é enviado nem salvo.",
      },
    } satisfies Record<ProjectId, Story>,
    saldo: {
      perDay: "Você pode gastar por dia",
      empty: "Tudo que entrou já foi gasto ou está comprometido.",
      leftOneDay: "Sobram {free} para {days} dia, com as contas já separadas.",
      leftManyDays: "Sobram {free} para {days} dias, com as contas já separadas.",
      shares: { spent: "Gasto", bills: "Comprometido", free: "Livre" },
      controls: {
        income: "Já recebi no mês",
        spent: "Já gastei",
        bills: "Contas que ainda vão vencer",
        days: "Dias até o fim do mês",
      },
    },
    atlas: {
      path: "Caminho do dado",
      stages: [
        {
          name: "Coletar",
          text: "O dado nasce em sistemas, aplicativos e sensores. Alguém precisa trazê-lo sem perder nada no caminho.",
        },
        {
          name: "Guardar",
          text: "Tudo vai para um lugar organizado em camadas, com custo e acesso sob controle.",
        },
        {
          name: "Transformar",
          text: "Dado bruto é limpo, testado e vira tabela em que as pessoas confiam.",
        },
        {
          name: "Analisar",
          text: "Tabelas viram respostas: por que a venda caiu, qual versão funcionou melhor.",
        },
        {
          name: "Prever",
          text: "Modelos aprendem com o histórico para prever, recomendar e conversar.",
        },
      ],
      roles: {
        "data-engineer": "Engenheiro(a) de Dados",
        "data-architect": "Arquiteto(a) de Dados e Governança",
        "analytics-engineer": "Engenheiro(a) de Analytics",
        "data-analyst": "Analista de Dados",
        "bi-specialist": "Especialista em BI",
        "product-data-analyst": "Analista de Dados de Produto",
        "data-scientist": "Cientista de Dados",
        "ml-engineer": "Engenheiro(a) de Machine Learning",
        "ai-data-engineer": "Engenheiro(a) de IA e Dados",
      } satisfies Record<AtlasRoleId, string>,
    },
    sira: {
      room: "Laboratório 3, hoje",
      duration: "Duração",
      startTime: "Horário de início",
      hour: "{hour}h",
      you: "Você",
      bookings: { lesson: "Aula", exam: "Prova" },
      closed: "A sala fecha às {end}. Escolha um horário mais cedo.",
      conflict: "Não dá: tem {title} das {start} às {end}.",
      free: "Livre das {start} às {end}.",
      pending:
        "Pedido das {start} às {end} aguardando. O horário já fica bloqueado para os outros. Agora a decisão é sua.",
      approved: "Reserva das {start} às {end} aprovada.",
      rejected: "Pedido recusado. O horário das {start} às {end} voltou a ficar livre.",
      request: "Pedir reserva",
      approve: "Aprovar",
      reject: "Recusar",
      again: "Fazer outro pedido",
    },
    bvapp: {
      name: "BVApp",
      title: "Portal educacional, projeto integrador do IFPB",
      text: "No back-end, fiz rotas para desativar perfis, revogar acessos e exportar documentos em PDF, com permissões por papel e testes. No front-end, formulários com mídia, histórico de modelos e leitura de documentos no navegador.",
      tools: "Flask, Next.js e PostgreSQL. O código é privado.",
    },
  },
  about: {
    heading: "Comecei programando robôs.",
    paragraphs: [
      "No ensino médio, entrei no grupo de robótica da escola. A gente programava robôs em Arduino para competir, e ali vi que gostava de criar coisas. Terminei a escola decidido e fui cursar Engenharia de Software no IFPB.",
      "Sou de João Pessoa e sou prático. Gosto de pensar, ter ideias e pôr a mão na massa. Prefiro testar uma ideia a passar a reunião inteira na teoria.",
      "Fora do código, jogo o que aparecer: futebol, futsal, basquete, handebol, até vôlei. No videogame, sou craque no FIFA e também jogo Fortnite e Pokémon.",
    ],
    avatarAlt: "Foto de Pedro Sales",
    ball: {
      kick: "Chutar a bola",
      prompt: "Toque na bola e não deixe cair.",
      playing: "Embaixadinhas: {count}",
      dropped: "Caiu com {count}. Seu recorde: {best}.",
    },
  },
  experience: {
    heading: "Onde trabalho com isso",
    jobs: {
      adr: {
        company: "ADR Empreendimentos",
        role: "Estágio em Automação e IA",
        period: "Desde julho de 2026",
        text: "Desenvolvo sistemas web internos e faço as ferramentas da empresa trocarem dados sem trabalho manual.",
        items: [
          "Aplicações internas, da tela ao banco de dados, com permissões por perfil",
          "Integrações entre sistemas por APIs e webhooks",
          "Automações em n8n e agentes de IA para atendimento e suporte",
        ],
      },
      quinze: {
        company: "Agência Quinze e Inteligentte Lab",
        role: "Estágio em Automação e IA",
        period: "Novembro de 2025 a julho de 2026",
        text: "Foi onde comecei a ligar sistemas: montei fluxos que outras pessoas podiam reaproveitar.",
        items: [
          "Fluxos em n8n, Make e Zaia",
          "Agentes de conversa para classificar, resumir e atender",
          "Integrações com WhatsApp e Instagram, com documentação e manutenção",
        ],
      },
    } satisfies Record<(typeof jobIds)[number], Job>,
  },
  course: {
    heading: "Minicurso de agentes de IA",
    quote: "“Se sabe arrastar bloquinhos e tem curiosidade, já está no caminho.”",
    text: "Está no material do minicurso de agentes de IA que apresentei em equipe no IFTech. A ideia era sair do “IA é coisa de filme” e montar um agente no n8n, bloco por bloco, com quem nunca tinha feito isso.",
    link: "Ver material do minicurso",
  },
  tools: {
    heading: "O que uso, e onde usei",
    filterLabel: "Onde usei",
    filterPrompt: "Destacar o que usei em",
    sources: {
      internships: "Estágios",
      meusaldo: "MeuSaldo",
      "data-atlas": "Data Atlas",
      sira: "SIRA",
      ifpb: "IFPB e competição",
      course: "Minicurso",
    } satisfies Record<ToolSourceId, string>,
    areas: {
      backend: "Back-end",
      frontend: "Front-end",
      automation: "Automação e IA",
      data: "Dados",
      quality: "Qualidade e entrega",
      process: "Processo",
    } satisfies Record<ToolAreaId, string>,
    names: {
      restApis: "APIs REST",
      roles: "Permissões por papel",
      htmlCss: "HTML e CSS",
      chatAgents: "Agentes conversacionais",
      llms: "Integração de LLMs",
      requirements: "Levantamento de requisitos",
      docs: "Documentação técnica",
      agile: "Metodologias ágeis",
    } satisfies Record<TranslatedToolId, string>,
    learningTitle: "Aprendendo agora",
    learning:
      "Java e Spring Boot, Kotlin e Jetpack Compose, Swift e SwiftUI, Hadoop, Hive, Spark e Huawei Cloud",
  },
  contact: {
    heading: "Tem dois sistemas que não se falam?",
    text: "Me conta o que você precisa ligar. Pode escrever para",
    send: "Enviar e-mail",
    lastPush: "Último código público enviado em {date}, no projeto",
  },
};

export type Copy = typeof pt;
