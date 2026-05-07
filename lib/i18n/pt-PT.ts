import type { Dict } from './pt-BR';

export const ptPT: Dict = {
  locale: 'pt-PT',
  nav: {
    treino: 'Treino',
    dieta: 'Dieta',
    feed: 'Feed',
    conta: 'Conta'
  },
  landing: {
    nav: {
      features: 'Funcionalidades',
      pricing: 'Planos',
      coaches: 'Para Coaches',
      login: 'Entrar'
    },
    hero: {
      eyebrow: 'A app de fitness do teu treinador, no teu bolso',
      title1: 'O teu treino.',
      title2: 'A tua dieta.',
      title3: 'O teu progresso.',
      subtitle:
        'Plataforma onde personal trainers entregam programas e os alunos seguem com clareza absoluta — treinos, dieta, fotos de evolução e feedback num só sítio.',
      ctaPrimary: 'Começar agora',
      ctaSecondary: 'Ver demonstração',
      stat1: 'Atletas activos',
      stat2: 'Coaches certificados',
      stat3: 'Programas entregues'
    },
    features: {
      eyebrow: 'O que ganhas',
      title: 'Tudo o que um aluno sério precisa',
      list: [
        {
          t: 'Treinos guiados',
          d: 'Vídeos GIF para cada exercício, sets, reps, descanso e tempo sob tensão. Tal como o teu coach desenhou.'
        },
        {
          t: 'Dieta inteligente',
          d: 'Macros, refeições recomendadas, registos do dia e ajustes em tempo real conforme o teu progresso.'
        },
        {
          t: 'Check Shape mensal',
          d: 'Envio de fotos frente, lado e costas — comparativos lado a lado, evolução real e mensurável.'
        },
        {
          t: 'Feedback do coach',
          d: 'Avaliação de cada treino, dificuldade, sugestões. O teu coach acompanha sem precisar de ligar.'
        }
      ]
    },
    pricing: {
      eyebrow: 'Planos',
      title: 'Um preço, acesso completo',
      sub: 'Cancela quando quiseres. Sem fidelização.',
      planName: 'Pro',
      planSub: 'Para alunos sérios',
      price: '$100',
      per: '/mês',
      includes: 'O que está incluído:',
      features: [
        'Treinos personalizados ilimitados',
        'Plano alimentar com macros',
        'Check Shape mensal',
        'Feed da tua comunidade',
        'Feedback directo do teu coach',
        'Acesso iOS, Android e Web',
        'Cancela quando quiseres'
      ],
      cta: 'Subscrever agora'
    },
    footer: {
      tagline: 'Loan\'s App — Construído por atletas, para atletas.',
      product: 'Produto',
      company: 'Empresa',
      legal: 'Legal',
      copyright: '© 2025 Loan\'s App. Todos os direitos reservados.'
    }
  },
  auth: {
    loginTitle: 'Bem-vindo de volta',
    loginSub: 'Entra para continuar o teu programa',
    email: 'E-mail',
    password: 'Palavra-passe',
    submit: 'Entrar',
    demoNote: 'Modo demo: clica em Entrar para aceder à app',
    forgot: 'Esqueci a palavra-passe'
  },
  app: {
    feed: { title: 'Feed', newPost: 'Nova publicação' },
    treino: {
      title: 'Treino',
      designedBy: 'Designado por',
      goal: 'Força e hipertrofia',
      duration: '8 semanas',
      frequency: '3 dias/semana',
      sessionTime: '50 min',
      progress: '30%',
      todayWorkout: 'Treino de hoje',
      start: 'Iniciar treino',
      sets: 'sets',
      minutes: 'minutos',
      timesPerWeek: '2 vezes por semana / 3 sets',
      exercises: 'Exercícios'
    },
    dieta: {
      title: 'Dieta',
      designedBy: 'Criado por',
      summary: '1800 cal • 200g proteínas',
      calorias: 'Calorias',
      proteinas: 'Proteínas',
      carbs: 'Carbs',
      gorduras: 'Gorduras',
      breakfast: 'Pequeno-almoço',
      lunch: 'Almoço',
      snack: 'Lanche',
      dinner: 'Jantar',
      records: 'Registos',
      fromDiet: 'Da dieta',
      custom: 'Personalizado',
      logMeal: 'Registar refeição',
      recommendation: 'Recomendação',
      total: 'Total'
    },
    corpo: {
      title: 'Corpo',
      checkShape: 'Check Shape',
      checkMensal: 'Check Mensal',
      progress: '80%',
      daysLeft: '4 dias até o próximo Check Shape',
      front: 'Enviar vista frontal',
      side: 'Enviar vista lateral',
      back: 'Enviar vista traseira',
      sent: 'Enviada',
      pending: 'Pendente'
    },
    feedbacks: {
      title: 'Feedbacks',
      workoutFeedback: 'Feedback de treinos',
      total: 'Total',
      categories: 'Categorias',
      difficulty: 'Dificuldade'
    },
    conta: {
      title: 'Conta',
      streak: 'Dias em sequência',
      year: '1 ano',
      fromDiet: 'Da dieta',
      editProfile: 'Editar Perfil',
      anamnese: 'Anamneses',
      settings: 'Definições da Aplicação',
      help: 'Ajuda e suporte',
      logout: 'Sair'
    },
    common: { back: 'Voltar', send: 'Enviar', hoursAgo: 'h atrás' }
  },
  admin: {
    title: 'Loan\'s Admin',
    nav: {
      dashboard: 'Painel',
      clients: 'Alunos',
      coaches: 'Coaches',
      exercises: 'Exercícios',
      plans: 'Planos',
      billing: 'Faturação',
      settings: 'Definições'
    },
    dashboard: {
      title: 'Visão geral',
      sub: 'O pulso da Loan\'s App em tempo real',
      activeUsers: 'Utilizadores activos',
      mrr: 'MRR',
      churn: 'Churn 30d',
      newSignups: 'Novos registos',
      recentClients: 'Alunos recentes',
      recentActivity: 'Actividade recente'
    },
    clients: {
      title: 'Alunos',
      sub: 'Gere permissões, estados e acessos',
      search: 'Procurar aluno...',
      add: 'Adicionar aluno',
      name: 'Nome',
      email: 'E-mail',
      coach: 'Coach',
      plan: 'Plano',
      status: 'Estado',
      joined: 'Registado',
      actions: 'Acções',
      active: 'Activo',
      paused: 'Pausado',
      cancelled: 'Cancelado',
      view: 'Ver',
      edit: 'Editar',
      delete: 'Eliminar',
      confirmDelete: 'Tens a certeza? Esta acção é permanente.'
    },
    exercises: {
      title: 'Banco de exercícios',
      sub: 'GIFs alojados no Cloudflare R2 — 200 exercícios',
      add: 'Adicionar exercício',
      uploadHint: 'Arrasta GIFs ou clica para enviar',
      group: 'Grupo muscular',
      equipment: 'Equipamento',
      difficulty: 'Dificuldade'
    }
  },
  checkout: {
    title: 'Quase lá',
    sub: 'Loan\'s App Pro — $100/mês',
    summary: 'Resumo do pedido',
    plan: 'Plano Pro mensal',
    tax: 'Impostos calculados na próxima etapa',
    total: 'Total hoje',
    pay: 'Pagar com Stripe',
    cancel: 'Cancela quando quiseres. Reembolso em 7 dias.',
    secured: 'Pagamento seguro processado por Stripe'
  }
};
