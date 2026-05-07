// All UI copy lives here. Master locale = pt-BR.
// Other locales mirror the same keys.

export const ptBR = {
  locale: 'pt-BR',
  nav: {
    treino: 'Treino',
    dieta: 'Dieta',
    feed: 'Feed',
    conta: 'Conta'
  },
  landing: {
    nav: {
      features: 'Recursos',
      pricing: 'Planos',
      coaches: 'Para Coaches',
      login: 'Entrar'
    },
    hero: {
      eyebrow: 'O app de fitness do seu treinador, no seu bolso',
      title1: 'Seu treino.',
      title2: 'Sua dieta.',
      title3: 'Seu progresso.',
      subtitle:
        'Plataforma onde personal trainers entregam programas e seus alunos seguem com clareza absoluta — treinos, dieta, fotos de evolução e feedback em um só lugar.',
      ctaPrimary: 'Começar agora',
      ctaSecondary: 'Ver demonstração',
      stat1: 'Atletas ativos',
      stat2: 'Coaches certificados',
      stat3: 'Programas entregues'
    },
    features: {
      eyebrow: 'O que você ganha',
      title: 'Tudo que um aluno sério precisa',
      list: [
        {
          t: 'Treinos guiados',
          d: 'Vídeos em GIF para cada exercício, sets, reps, descanso e tempo sob tensão. Tudo do jeito que seu coach desenhou.'
        },
        {
          t: 'Dieta inteligente',
          d: 'Macros, refeições recomendadas, registros do dia e ajustes em tempo real conforme seu progresso.'
        },
        {
          t: 'Check Shape mensal',
          d: 'Envio de fotos frente, lado e costas — comparativos lado a lado, evolução real e mensurável.'
        },
        {
          t: 'Feedback do coach',
          d: 'Avaliação de cada treino, dificuldade, sugestões. Seu coach acompanha sem precisar te ligar.'
        }
      ]
    },
    pricing: {
      eyebrow: 'Planos',
      title: 'Um preço, acesso completo',
      sub: 'Cancele quando quiser. Sem fidelidade.',
      planName: 'Pro',
      planSub: 'Para alunos sérios',
      price: '$100',
      per: '/mês',
      includes: 'O que está incluso:',
      features: [
        'Treinos personalizados ilimitados',
        'Plano alimentar com macros',
        'Check Shape mensal',
        'Feed da sua comunidade',
        'Feedback direto do seu coach',
        'Acesso iOS, Android e Web',
        'Cancele quando quiser'
      ],
      cta: 'Assinar agora'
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
    loginSub: 'Entre para continuar seu programa',
    email: 'E-mail',
    password: 'Senha',
    submit: 'Entrar',
    demoNote: 'Modo demo: clique em Entrar para acessar o app',
    forgot: 'Esqueci minha senha'
  },
  app: {
    feed: {
      title: 'Feed',
      newPost: 'Novo post'
    },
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
      summary: '1800 cal • 200g proteinas',
      calorias: 'Calorias',
      proteinas: 'Proteínas',
      carbs: 'Carbs',
      gorduras: 'Gorduras',
      breakfast: 'Café da manhã',
      lunch: 'Almoço',
      snack: 'Lanche',
      dinner: 'Jantar',
      records: 'Registros',
      fromDiet: 'Da dieta',
      custom: 'Customizado',
      logMeal: 'Registrar refeição',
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
      settings: 'Configurações do Aplicativo',
      help: 'Ajuda e suporte',
      logout: 'Sair'
    },
    common: {
      back: 'Voltar',
      send: 'Enviar',
      hoursAgo: 'h atrás'
    }
  },
  admin: {
    title: 'Loan\'s Admin',
    nav: {
      dashboard: 'Painel',
      clients: 'Alunos',
      coaches: 'Coaches',
      exercises: 'Exercícios',
      plans: 'Planos',
      billing: 'Faturamento',
      settings: 'Configurações'
    },
    dashboard: {
      title: 'Visão geral',
      sub: 'O pulso do Loan\'s App em tempo real',
      activeUsers: 'Usuários ativos',
      mrr: 'MRR',
      churn: 'Churn 30d',
      newSignups: 'Novos cadastros',
      recentClients: 'Alunos recentes',
      recentActivity: 'Atividade recente'
    },
    clients: {
      title: 'Alunos',
      sub: 'Gerencie permissões, status e acessos',
      search: 'Buscar aluno...',
      add: 'Adicionar aluno',
      name: 'Nome',
      email: 'E-mail',
      coach: 'Coach',
      plan: 'Plano',
      status: 'Status',
      joined: 'Cadastrado',
      actions: 'Ações',
      active: 'Ativo',
      paused: 'Pausado',
      cancelled: 'Cancelado',
      view: 'Ver',
      edit: 'Editar',
      delete: 'Excluir',
      confirmDelete: 'Tem certeza? Esta ação é permanente.'
    },
    exercises: {
      title: 'Banco de exercícios',
      sub: 'GIFs hospedados no Cloudflare R2 — 200 exercícios',
      add: 'Adicionar exercício',
      uploadHint: 'Arraste GIFs ou clique para enviar',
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
    cancel: 'Cancelar quando quiser. Reembolso em 7 dias.',
    secured: 'Pagamento seguro processado por Stripe'
  }
};

export type Dict = typeof ptBR;
