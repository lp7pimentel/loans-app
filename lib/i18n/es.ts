import type { Dict } from './pt-BR';

export const esES: Dict = {
  locale: 'es',
  nav: {
    treino: 'Entreno',
    dieta: 'Dieta',
    feed: 'Feed',
    conta: 'Cuenta'
  },
  landing: {
    nav: {
      features: 'Funciones',
      pricing: 'Planes',
      coaches: 'Para Coaches',
      login: 'Entrar'
    },
    hero: {
      eyebrow: 'La app de fitness de tu entrenador, en tu bolsillo',
      title1: 'Tu entreno.',
      title2: 'Tu dieta.',
      title3: 'Tu progreso.',
      subtitle:
        'La plataforma donde los entrenadores entregan programas y los atletas los ejecutan con claridad absoluta — entrenos, dieta, fotos de progreso y feedback en un solo lugar.',
      ctaPrimary: 'Empezar ahora',
      ctaSecondary: 'Ver demo',
      stat1: 'Atletas activos',
      stat2: 'Coaches certificados',
      stat3: 'Programas entregados'
    },
    features: {
      eyebrow: 'Lo que obtienes',
      title: 'Todo lo que un atleta serio necesita',
      list: [
        {
          t: 'Entrenos guiados',
          d: 'GIFs para cada movimiento, series, repeticiones, descanso y tiempo bajo tensión. Justo como tu coach lo diseñó.'
        },
        {
          t: 'Nutrición inteligente',
          d: 'Macros, comidas recomendadas, registros diarios y ajustes en tiempo real según tu progreso.'
        },
        {
          t: 'Check Shape mensual',
          d: 'Fotos frontal, lateral y trasera — comparativas lado a lado, progreso real y medible.'
        },
        {
          t: 'Feedback del coach',
          d: 'Calificación de cada entreno, dificultad, sugerencias. Tu coach te acompaña sin tener que llamarte.'
        }
      ]
    },
    pricing: {
      eyebrow: 'Planes',
      title: 'Un precio, acceso completo',
      sub: 'Cancela cuando quieras. Sin permanencia.',
      planName: 'Pro',
      planSub: 'Para atletas serios',
      price: '$100',
      per: '/mes',
      includes: 'Qué incluye:',
      features: [
        'Entrenos personalizados ilimitados',
        'Plan nutricional con macros',
        'Check Shape mensual',
        'Feed de tu comunidad',
        'Feedback directo de tu coach',
        'Acceso iOS, Android y Web',
        'Cancela cuando quieras'
      ],
      cta: 'Suscribirme ahora'
    },
    footer: {
      tagline: 'Loan\'s App — Construido por atletas, para atletas.',
      product: 'Producto',
      company: 'Empresa',
      legal: 'Legal',
      copyright: '© 2025 Loan\'s App. Todos los derechos reservados.'
    }
  },
  auth: {
    loginTitle: 'Bienvenido de vuelta',
    loginSub: 'Entra para continuar tu programa',
    email: 'Correo',
    password: 'Contraseña',
    submit: 'Entrar',
    demoNote: 'Modo demo: pulsa Entrar para acceder a la app',
    forgot: 'Olvidé mi contraseña'
  },
  app: {
    feed: { title: 'Feed', newPost: 'Nuevo post' },
    treino: {
      title: 'Entreno',
      designedBy: 'Diseñado por',
      goal: 'Fuerza e hipertrofia',
      duration: '8 semanas',
      frequency: '3 días/semana',
      sessionTime: '50 min',
      progress: '30%',
      todayWorkout: 'Entreno de hoy',
      start: 'Empezar entreno',
      sets: 'series',
      minutes: 'minutos',
      timesPerWeek: '2 veces por semana / 3 series',
      exercises: 'Ejercicios'
    },
    dieta: {
      title: 'Dieta',
      designedBy: 'Creado por',
      summary: '1800 cal • 200g proteínas',
      calorias: 'Calorías',
      proteinas: 'Proteínas',
      carbs: 'Carbs',
      gorduras: 'Grasas',
      breakfast: 'Desayuno',
      lunch: 'Almuerzo',
      snack: 'Snack',
      dinner: 'Cena',
      records: 'Registros',
      fromDiet: 'De la dieta',
      custom: 'Personalizado',
      logMeal: 'Registrar comida',
      recommendation: 'Recomendación',
      total: 'Total'
    },
    corpo: {
      title: 'Cuerpo',
      checkShape: 'Check Shape',
      checkMensal: 'Check Mensual',
      progress: '80%',
      daysLeft: '4 días hasta el próximo Check Shape',
      front: 'Enviar vista frontal',
      side: 'Enviar vista lateral',
      back: 'Enviar vista trasera',
      sent: 'Enviada',
      pending: 'Pendiente'
    },
    feedbacks: {
      title: 'Feedbacks',
      workoutFeedback: 'Feedback de entrenos',
      total: 'Total',
      categories: 'Categorías',
      difficulty: 'Dificultad'
    },
    conta: {
      title: 'Cuenta',
      streak: 'Días seguidos',
      year: '1 año',
      fromDiet: 'En dieta',
      editProfile: 'Editar perfil',
      anamnese: 'Anamnesis',
      settings: 'Ajustes de la app',
      help: 'Ayuda y soporte',
      logout: 'Salir'
    },
    common: { back: 'Volver', send: 'Enviar', hoursAgo: 'h atrás' }
  },
  admin: {
    title: 'Loan\'s Admin',
    nav: {
      dashboard: 'Panel',
      clients: 'Alumnos',
      coaches: 'Coaches',
      exercises: 'Ejercicios',
      plans: 'Planes',
      billing: 'Facturación',
      settings: 'Ajustes'
    },
    dashboard: {
      title: 'Visión general',
      sub: 'El pulso de Loan\'s App en tiempo real',
      activeUsers: 'Usuarios activos',
      mrr: 'MRR',
      churn: 'Churn 30d',
      newSignups: 'Nuevos registros',
      recentClients: 'Alumnos recientes',
      recentActivity: 'Actividad reciente'
    },
    clients: {
      title: 'Alumnos',
      sub: 'Gestiona permisos, estados y accesos',
      search: 'Buscar alumno...',
      add: 'Añadir alumno',
      name: 'Nombre',
      email: 'Correo',
      coach: 'Coach',
      plan: 'Plan',
      status: 'Estado',
      joined: 'Registrado',
      actions: 'Acciones',
      active: 'Activo',
      paused: 'Pausado',
      cancelled: 'Cancelado',
      view: 'Ver',
      edit: 'Editar',
      delete: 'Eliminar',
      confirmDelete: '¿Seguro? Esta acción es permanente.'
    },
    exercises: {
      title: 'Banco de ejercicios',
      sub: 'GIFs alojados en Cloudflare R2 — 200 ejercicios',
      add: 'Añadir ejercicio',
      uploadHint: 'Arrastra GIFs o haz clic para subir',
      group: 'Grupo muscular',
      equipment: 'Equipo',
      difficulty: 'Dificultad'
    }
  },
  checkout: {
    title: 'Casi listo',
    sub: 'Loan\'s App Pro — $100/mes',
    summary: 'Resumen del pedido',
    plan: 'Pro mensual',
    tax: 'Impuestos calculados en el siguiente paso',
    total: 'Total hoy',
    pay: 'Pagar con Stripe',
    cancel: 'Cancela cuando quieras. Reembolso de 7 días.',
    secured: 'Pago seguro procesado por Stripe'
  }
};
