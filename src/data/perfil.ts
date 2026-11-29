// Dados públicos do portfólio. Atualize aqui quando revisar o currículo.
const empresa = 'Exército Brasileiro';

export const perfil = {
  nome: 'João Pedro da Silva Santos',
  cargo: 'Analista de Sistemas & Cloud | Cloud Computing e Suporte N2',
  resumo: 'Atuo em TI no Exército Brasileiro desde 2019, com experiência em infraestrutura, sustentação de sistemas e suporte N1/N2 em ambientes de missão crítica. Sou bacharel em Ciência da Computação, com pós-graduações em Data Center e Cloud Computing e em DevOps.',
  linkedin: 'https://www.linkedin.com/in/joaopedro-ssantos/',
  github: 'https://github.com/JpedroSSantos',
  experiencias: [
    {
      empresa,
      cargo: 'Analista de Sistemas — Infraestrutura de TI',
      periodo: '10/2024 — atual',
      descricao: 'Presto suporte N1/N2 a 1.200 usuários civis e militares. Atuo na gestão de incidentes e na sustentação de sistemas críticos, administro a telefonia corporativa, que atende 300 ramais e pontos, e apoio a administração de redes, CFTV e banco de dados Oracle.',
      tecnologias: ['GLPI', 'Linux', 'Windows Server', 'TCP/IP', 'VoIP', 'Oracle'],
    },
    {
      empresa,
      cargo: 'Analista de Processos',
      periodo: '12/2021 — 05/2024',
      descricao: 'Atuei na digitalização de mais de 3.000 processos previdenciários para o e-Pessoal do TCU e na revisão de documentos oficiais para manter a conformidade e a rastreabilidade.',
      tecnologias: ['e-Pessoal', 'Gestão documental'],
    },
    {
      empresa,
      cargo: 'Analista de Suporte de Sistemas',
      periodo: '03/2020 — 01/2021',
      descricao: 'Prestei suporte a usuários, monitorei sistemas, gerenciei chamados e instalei e configurei software em 70 estações de trabalho.',
      tecnologias: ['Suporte técnico', 'Gestão de incidentes'],
    },
    {
      empresa,
      cargo: 'Assistente Administrativo',
      periodo: '03/2019 — 03/2020 · 01/2021 — 12/2021 · 05/2024 — 10/2024',
      descricao: 'Atuei em gestão de pessoas, controle de materiais, gestão documental e atendimento ao usuário.',
      tecnologias: [],
    },
  ],
  skills: {
    cloud: ['AWS', 'EC2', 'S3', 'IAM', 'VPC'],
    infraestrutura: ['Linux', 'Windows Server', 'TCP/IP', 'Switches', 'Firewall', 'Oracle 12c'],
    suporte: ['Suporte N1/N2', 'GLPI', 'Gestão de incidentes', 'Monitoramento de sistemas'],
    automacao: ['Python', 'Bash'],
    telefonia: ['PABX', 'VoIP'],
    seguranca: ['Fundamentos de cibersegurança', 'Segurança da informação', 'CFTV'],
  },
  formacao: [
    { curso: 'Pós-graduação em Data Center e Cloud Computing', instituicao: 'UNOPAR', periodo: '05/2024 — 03/2025' },
    { curso: 'Pós-graduação em DevOps', instituicao: 'UNOPAR', periodo: '01/2024 — 11/2024' },
    { curso: 'Bacharelado em Ciência da Computação', instituicao: 'Universidade de Franca', periodo: '2020 — 2023' },
  ],
  certificacoesECursos: [
    { nome: 'AWS Certified Cloud Practitioner', instituicao: 'AWS' },
    { nome: 'Fortinet Certified Fundamentals in Cybersecurity (NSE 2)', instituicao: 'Fortinet' },
    { nome: 'Arquiteto de soluções em nuvem Huawei', instituicao: 'IFSP — Campus Bragança Paulista' },
  ],
  idiomas: [{ idioma: 'Inglês', nivel: 'Intermediário a avançado, em desenvolvimento' }],
};

export const rotulosSkills: Record<keyof typeof perfil.skills, string> = {
  cloud: 'Cloud Computing',
  infraestrutura: 'Infraestrutura',
  suporte: 'Suporte e ITSM',
  automacao: 'Automação',
  telefonia: 'Telefonia corporativa',
  seguranca: 'Segurança',
};
