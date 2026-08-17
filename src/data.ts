import { ServiceItem, TestimonialItem } from './types';

export const BRAND_CONFIG = {
  name: "Leonardo Contabilidade",
  founder: "Léo Costa",
  founderTitle: "Contador & Estrategista Tributário",
  crc: "CRC Ativo - Atendimento Nacional",
  phone: "74 99196-2045",
  rawPhone: "5574991962045",
  instagram: "leo.costa_contador",
  instagramUrl: "https://instagram.com/leo.costa_contador",
  whatsappUrl: "https://wa.me/5574991962045?text=Ol%C3%A1%20L%C3%A9o%2C%20vi%20o%20site%20da%20Leonardo%20Contabilidade%20e%20gostaria%20de%20agendar%20uma%20consultoria%20gratuita%20para%20minha%20empresa!",
  heroImageUrl: "https://i.imgur.com/axR3KNO.png",
  location: "Atendimento Digital em Todo o Brasil & Presencial",
  email: "contato@leonardocontabilidade.com.br",
  hours: "Segunda a Sexta, das 08h às 18h (Plantão WhatsApp)"
};

export const CORE_PILLARS = [
  {
    title: "GESTÃO INTELIGENTE",
    desc: "Decisões com base em dados reais e dashboards claros.",
    icon: "TrendingUp"
  },
  {
    title: "SEGURANÇA E CONFORMIDADE",
    desc: "Total conformidade fiscal e contábil, blindando seu patrimônio.",
    icon: "ShieldCheck"
  },
  {
    title: "ATENDIMENTO HUMANO E ÁGIL",
    desc: "Suporte próximo, rápido e eficiente direto no WhatsApp.",
    icon: "Users"
  },
  {
    title: "FOCO NO CRESCIMENTO",
    desc: "Mais lucro líquido no seu bolso e menos preocupações burocráticas.",
    icon: "Target"
  }
];

export const FOOTER_PILLARS = [
  { label: "COMPROMISSO COM VOCÊ", icon: "CheckCircle2" },
  { label: "TRANSPARÊNCIA SEMPRE", icon: "Eye" },
  { label: "SIGILO E SEGURANÇA", icon: "Lock" },
  { label: "EXPERIÊNCIA QUE FAZ A DIFERENÇA", icon: "Award" },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "planejamento-tributario",
    title: "Planejamento Tributário & Redução de Impostos",
    shortDesc: "Pague o menor imposto possível dentro da lei (Elisao Fiscal).",
    fullDesc: "Estudo aprofundado do seu modelo de negócio para enquadramento na menor alíquota (Simples Nacional, Fator R, Lucro Presumido ou Lucro Real), economizando milhares de reais todos os meses.",
    iconName: "Calculator",
    benefits: [
      "Aplicação estratégica de Fator R (redução de 15,5% para 6% em serviços)",
      "Recuperação de créditos tributários pagos a mais",
      "Blindagem contra bitributação e multas da Receita Federal"
    ],
    tag: "Mais Procurado"
  },
  {
    id: "abertura-migracao",
    title: "Abertura & Migração Descomplicada de Empresa",
    shortDesc: "Abra seu CNPJ com custo zero de honorários ou migre sem estresse.",
    fullDesc: "Cuidamos de 100% da burocracia na Junta Comercial, Receita, Prefeitura e órgãos regulatórios. Se já tem contador, nós fazemos toda a transição sem você precisar se desgastar.",
    iconName: "Building2",
    benefits: [
      "CNPJ ativo em tempo recorde",
      "Escolha correta de CNAEs para pagar menos impostos desde o dia 1",
      "Transição 100% gerenciada por nós junto ao contador anterior"
    ],
    tag: "Taxa Zero"
  },
  {
    id: "bpo-financeiro",
    title: "BPO Financeiro & Gestão de Fluxo de Caixa",
    shortDesc: "Terceirize o financeiro e foque apenas em vender e crescer.",
    fullDesc: "Nossa equipe assume contas a pagar, contas a receber, conciliação bancária diária, emissão de notas fiscais e relatórios gerenciais para você ter controle total sem perder tempo.",
    iconName: "PieChart",
    benefits: [
      "Conciliação bancária diária e relatórios semanais",
      "Emissão ágil de NF-e e boletos de cobrança",
      "Previsibilidade de caixa e redução de inadimplência"
    ]
  },
  {
    id: "contabilidade-consultiva",
    title: "Contabilidade Consultiva & Diagnóstico Mensal",
    shortDesc: "Mais que guias de impostos: um conselheiro financeiro para sua empresa.",
    fullDesc: "Análises periódicas de DRE, balancete e margem de contribuição. Reuniões estratégicas para te ajudar a definir preços, controlar custos e aumentar a lucratividade.",
    iconName: "BarChart3",
    benefits: [
      "Reuniões de alinhamento estratégico periódicas",
      "Indicadores de performance (KPIs) descomplicados",
      "Orientação direta na tomada de grandes decisões de investimento"
    ]
  },
  {
    id: "folha-trabalhista",
    title: "Gestão Trabalhista & Folha de Pagamento",
    shortDesc: "Segurança total nas contratações, pró-labore e eSocial.",
    fullDesc: "Cálculo preciso de folha, pró-labore dos sócios com máxima eficiência tributária, admissões, rescisões, férias e envio pontual de todas as obrigações ao eSocial.",
    iconName: "Users2",
    benefits: [
      "Otimização do pró-labore para pagar menos INSS e IRPF",
      "Zero riscos de passivos trabalhistas por erros de cálculo",
      "Suporte rápido para esclarecimento de dúvidas da CLT"
    ]
  },
  {
    id: "regularizacao-irpf",
    title: "Regularização de CPF/CNPJ & Malha Fina",
    shortDesc: "Saia do vermelho com a Receita e destrave certidões negativas.",
    fullDesc: "Parcelamento inteligente de débitos tributários, defesa em notificações fiscais e declaração de Imposto de Renda Pessoa Física para empresários e investidores.",
    iconName: "FileCheck",
    benefits: [
      "Desbloqueio de certidões negativas (CNDs)",
      "Parcelamentos com as melhores condições e descontos legais",
      "Declaração de IRPF totalmente alinhada com o faturamento do CNPJ"
    ]
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "wpp-1",
    clientName: "Dr. Marcelo Ramos",
    role: "Médico & Diretor Clínico",
    businessType: "Clínica Médica e Cirúrgica",
    category: "whatsapp",
    rating: 5,
    highlight: "Economia de R$ 42.000/ano no Simples com Fator R",
    content: "Fala Léo! Passando pra agradecer demais cara. Depois que você refez nosso planejamento e aplicou o Fator R, a alíquota despencou de quase 16% pra 6%. Só esse mês sobrou mais de 3.500 no caixa da clínica. O atendimento no Whats é surreal de rápido!",
    date: "Ontem às 16:42",
    savedAmount: "R$ 42.000 / ano",
    verified: true
  },
  {
    id: "audio-1",
    clientName: "Mariana Alencar",
    role: "CEO & Fundadora",
    businessType: "E-commerce de Cosméticos",
    category: "audio",
    rating: 5,
    highlight: "Áudio do WhatsApp: 'Melhor decisão que tomei no ano'",
    content: "Ouça o depoimento de Mariana sobre como o Léo Costa estruturou a segregação de ICMS-ST e economizou mais de R$ 28.000 na operação de vendas online.",
    date: "Segunda-feira às 11:20",
    savedAmount: "R$ 28.500 economizados",
    audioDuration: "0:48",
    verified: true
  },
  {
    id: "dir-1",
    clientName: "Guilherme Siqueira (@siqueira_tech)",
    role: "Sócio & Desenvolvedor",
    businessType: "Software House & Prestador TI",
    category: "direct",
    rating: 5,
    highlight: "Direct Instagram: Migração em 2 dias sem dor de cabeça",
    content: "Léo, vim te mandar essa DM pra elogiar. Meu antigo contador demorava 4 dias pra responder um e-mail. Com vocês, em menos de 10 min a dúvida tá resolvida. Vocês cuidaram de tudo na migração e ainda reduziram meus impostos com a nota correta de exportação de software.",
    date: "Há 3 dias",
    savedAmount: "Redução de 12% para 4.5%",
    verified: true
  },
  {
    id: "wpp-2",
    clientName: "Camila Fontes",
    role: "Arquiteta e Urbanista",
    businessType: "Studio de Arquitetura & Interiores",
    category: "whatsapp",
    rating: 5,
    highlight: "Abertura de CNPJ em 3 dias e nota fiscal configurada",
    content: "Léo do céu, você salvou minha vida com aquele contrato grande de projeto! Eu tava perdida achando que ia demorar semanas pra abrir empresa. Você abriu meu CNPJ, registrou no CAU, configurou o emissor de notas e me explicou tudo em áudio. Muito obrigada!",
    date: "Há 5 dias",
    verified: true
  },
  {
    id: "case-1",
    clientName: "Restaurante & Hamburgueria Premium",
    role: "Case de Sucesso",
    businessType: "Alimentação & Varejo",
    category: "case",
    rating: 5,
    highlight: "Recuperação de R$ 56.400 em impostos monofásicos de bebidas",
    content: "Revisão tributária dos últimos 5 anos identificou pagamento indevido de PIS/COFINS em bebidas frias. Créditos compensados diretamente nos impostos futuros, gerando alívio imediato no caixa.",
    date: "Último trimestre",
    savedAmount: "R$ 56.400 recuperados",
    verified: true
  },
  {
    id: "audio-2",
    clientName: "Rodrigo Mendonça",
    role: "Produtor Digital & Coprodutor",
    businessType: "Infoprodutos & Hotmart",
    category: "audio",
    rating: 5,
    highlight: "Áudio do WhatsApp: 'Contabilidade que realmente entende de digital'",
    content: "Rodrigo explica como a equipe do Léo Costa organizou a coprodução, emissão automática de NFSe e enquadramento ideal para cursos online e e-books.",
    date: "Semana passada",
    savedAmount: "Economia de R$ 19.800",
    audioDuration: "1:12",
    verified: true
  },
  {
    id: "dir-2",
    clientName: "Dra. Vanessa Teles (@vanessateles.odonto)",
    role: "Cirurgiã Dentista",
    businessType: "Consultório Odontológico",
    category: "direct",
    rating: 5,
    highlight: "Direct Instagram: Livro Caixa vs CNPJ",
    content: "Gente, o Léo fez um estudo comparativo se valia a pena eu continuar no Carnê-Leão ou abrir PJ. A diferença foi absurda! Só de não pagar 27,5% no IRPF já pagou 5 anos de honorários. Recomendo de olhos fechados!",
    date: "Ontem às 20:15",
    savedAmount: "R$ 31.000 / ano a menos de IR",
    verified: true
  },
  {
    id: "wpp-3",
    clientName: "Felipe Andrade",
    role: "Engenheiro Civil & Construtor",
    businessType: "Empreiteira & Obras",
    category: "whatsapp",
    rating: 5,
    highlight: "Regularização de CND e folha de obra sem estresse",
    content: "Grande Léo! Saiu a CND da obra de Petrolina hoje cedo sem nenhuma pendência. A Receita liberou de primeira porque a DISO e o CNO tavam impecáveis. Tamo junto parceiro!",
    date: "Hoje às 09:18",
    verified: true
  }
];

export const COMPARISON_DATA = [
  {
    feature: "Tempo de resposta às dúvidas",
    traditional: "Até 48h a 72h por e-mail ou telefone ocupado",
    leonardo: "Atendimento ágil direto no WhatsApp em poucos minutos",
    isWin: true
  },
  {
    feature: "Planejamento Tributário",
    traditional: "Raramente feito; colocam a empresa no Simples padrão sem analisar",
    leonardo: "Estudo contínuo para pagar o MENOR imposto legal (Fator R, Lucro Presumido, etc.)",
    isWin: true
  },
  {
    feature: "Postura Profissional",
    traditional: "Burocrática: apenas geram guias de impostos (DARF/DAS) no fim do mês",
    leonardo: "Estratégica & Consultiva: relatórios de lucro, suporte em decisões e corte de custos",
    isWin: true
  },
  {
    feature: "Troca de Contador",
    traditional: "Dificultam a entrega de documentos e cobram taxas indevidas",
    leonardo: "Processo 100% gratuito e conduzido por nós, sem atritos",
    isWin: true
  },
  {
    feature: "Tecnologia e Envio de Documentos",
    traditional: "Pilhas de papel e malotes físicos antiquados",
    leonardo: "100% Digital, seguro na nuvem, acessível do celular",
    isWin: true
  }
];

export const FAQ_DATA = [
  {
    question: "Como funciona a troca de contador? É muito burocrático?",
    answer: "É extremamente simples e você não precisa ter dor de cabeça! Nossa equipe cuida de 100% da transição. Nós solicitamos a documentação ao seu antigo contador, fazemos a auditoria de entrada e assumimos sua contabilidade sem interromper as atividades da sua empresa."
  },
  {
    question: "Como a Leonardo Contabilidade consegue reduzir meus impostos legalmente?",
    answer: "Através da Elisão Fiscal (planejamento tributário estratégico). Nós analisamos seus CNAEs, a folha de pagamento, despesas operacionais e aplicamos benefícios da legislação brasileira, como o Fator R no Simples Nacional, segregação de ICMS monofásico, equiparação hospitalar para clínicas e regimes tributários mais vantajosos."
  },
  {
    question: "Quanto custa para abrir uma empresa com vocês?",
    answer: "Nossos honorários para abertura de empresa são ZERO! Você arca apenas com as taxas oficiais do governo (Junta Comercial e Prefeitura do seu município). Cuidamos de todo o processo do início ao fim."
  },
  {
    question: "Vocês atendem empresas de qualquer lugar do Brasil?",
    answer: "Sim! Somos uma contabilidade digital com atendimento em nível nacional. Nossos sistemas são 100% integrados às prefeituras e juntas comerciais de todo o país, oferecendo a conveniência do digital com o calor e a proximidade do atendimento humano no WhatsApp."
  },
  {
    question: "O atendimento é realmente direto com especialistas?",
    answer: "Sim! Nada de robôs travados ou tickets sem resposta. Você tem canal direto com o Léo Costa e equipe sênior no WhatsApp para tirar dúvidas em tempo real."
  },
  {
    question: "Como funciona a consultoria gratuita inicial?",
    answer: "Você clica em um dos botões do site, fala conosco pelo WhatsApp e agendamos uma conversa de 20 minutos (ou por mensagem, como preferir). Nós analisamos sua situação atual, apontamos onde você está perdendo dinheiro e apresentamos um plano claro de ação."
  }
];

export const NICHE_DATA = [
  {
    title: "Médicos, Clínicas & Saúde",
    desc: "Redução de até 60% nos impostos via Fator R e Equiparação Hospitalar.",
    icon: "Stethoscope",
    stat: "Economia média: R$ 3.800/mês"
  },
  {
    title: "Prestadores de Serviços & TI",
    desc: "Enquadramento no Anexo III do Simples Nacional a partir de 6%.",
    icon: "Laptop",
    stat: "Redução de 15.5% para 6%"
  },
  {
    title: "E-commerce & Mercados Digitais",
    desc: "Gestão de ICMS-ST, emissão massiva de NF-e e controle de estoque.",
    icon: "ShoppingCart",
    stat: "Recuperação de créditos"
  },
  {
    title: "Infoprodutores & Afiliados",
    desc: "Contabilidade especializada em Hotmart, Kiwify, Eduzz e coprodução.",
    icon: "Sparkles",
    stat: "Blindagem de comissões"
  },
  {
    title: "Advogados & Consultorias",
    desc: "Sociedade Unipessoal de Advocacia (SUA) e otimização de honorários.",
    icon: "Scale",
    stat: "Alíquotas reduzidas"
  },
  {
    title: "Comércio & Negócios Locais",
    desc: "Segregação de impostos monofásicos (bebidas, autopeças, perfumaria).",
    icon: "Store",
    stat: "Zero bitributação"
  }
];
