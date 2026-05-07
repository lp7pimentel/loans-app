import type { Dict } from './pt-BR';

export const enUS: Dict = {
  locale: 'en-US',
  nav: {
    treino: 'Workout',
    dieta: 'Diet',
    feed: 'Feed',
    conta: 'Account'
  },
  landing: {
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      coaches: 'For Coaches',
      login: 'Sign in'
    },
    hero: {
      eyebrow: 'Your coach\'s fitness app, in your pocket',
      title1: 'Your training.',
      title2: 'Your nutrition.',
      title3: 'Your progress.',
      subtitle:
        'The platform where personal trainers deliver programs and athletes execute with absolute clarity — workouts, diet, progress photos and feedback in one place.',
      ctaPrimary: 'Get started',
      ctaSecondary: 'See it live',
      stat1: 'Active athletes',
      stat2: 'Certified coaches',
      stat3: 'Programs delivered'
    },
    features: {
      eyebrow: 'What you get',
      title: 'Everything a serious athlete needs',
      list: [
        {
          t: 'Guided workouts',
          d: 'GIF demonstrations for every movement, sets, reps, rest and time under tension. Exactly how your coach designed it.'
        },
        {
          t: 'Smart nutrition',
          d: 'Macros, recommended meals, daily logs and real-time adjustments based on your progress.'
        },
        {
          t: 'Monthly Shape Check',
          d: 'Front, side and back photos — side-by-side comparisons, real and measurable progress.'
        },
        {
          t: 'Coach feedback',
          d: 'Per-workout ratings, difficulty, suggestions. Your coach stays in the loop without picking up the phone.'
        }
      ]
    },
    pricing: {
      eyebrow: 'Pricing',
      title: 'One price, full access',
      sub: 'Cancel any time. No lock-in.',
      planName: 'Pro',
      planSub: 'For serious athletes',
      price: '$100',
      per: '/mo',
      includes: 'What\'s included:',
      features: [
        'Unlimited personalized workouts',
        'Nutrition plan with macro targets',
        'Monthly Shape Check',
        'Community feed',
        'Direct coach feedback',
        'iOS, Android and Web access',
        'Cancel any time'
      ],
      cta: 'Subscribe now'
    },
    footer: {
      tagline: 'Loan\'s App — Built by athletes, for athletes.',
      product: 'Product',
      company: 'Company',
      legal: 'Legal',
      copyright: '© 2025 Loan\'s App. All rights reserved.'
    }
  },
  auth: {
    loginTitle: 'Welcome back',
    loginSub: 'Sign in to continue your program',
    email: 'Email',
    password: 'Password',
    submit: 'Sign in',
    demoNote: 'Demo mode: click Sign in to access the app',
    forgot: 'Forgot password'
  },
  app: {
    feed: { title: 'Feed', newPost: 'New post' },
    treino: {
      title: 'Workout',
      designedBy: 'Designed by',
      goal: 'Strength & hypertrophy',
      duration: '8 weeks',
      frequency: '3 days/week',
      sessionTime: '50 min',
      progress: '30%',
      todayWorkout: 'Today\'s workout',
      start: 'Start workout',
      sets: 'sets',
      minutes: 'minutes',
      timesPerWeek: '2x per week / 3 sets',
      exercises: 'Exercises'
    },
    dieta: {
      title: 'Diet',
      designedBy: 'Created by',
      summary: '1800 cal • 200g protein',
      calorias: 'Calories',
      proteinas: 'Protein',
      carbs: 'Carbs',
      gorduras: 'Fat',
      breakfast: 'Breakfast',
      lunch: 'Lunch',
      snack: 'Snack',
      dinner: 'Dinner',
      records: 'Logs',
      fromDiet: 'From plan',
      custom: 'Custom',
      logMeal: 'Log meal',
      recommendation: 'Recommendation',
      total: 'Total'
    },
    corpo: {
      title: 'Body',
      checkShape: 'Shape Check',
      checkMensal: 'Monthly Check',
      progress: '80%',
      daysLeft: '4 days until next Shape Check',
      front: 'Send front view',
      side: 'Send side view',
      back: 'Send back view',
      sent: 'Sent',
      pending: 'Pending'
    },
    feedbacks: {
      title: 'Feedback',
      workoutFeedback: 'Workout feedback',
      total: 'Total',
      categories: 'Categories',
      difficulty: 'Difficulty'
    },
    conta: {
      title: 'Account',
      streak: 'Day streak',
      year: '1 year',
      fromDiet: 'On diet',
      editProfile: 'Edit profile',
      anamnese: 'Anamnesis',
      settings: 'App settings',
      help: 'Help & support',
      logout: 'Log out'
    },
    common: { back: 'Back', send: 'Send', hoursAgo: 'h ago' }
  },
  admin: {
    title: 'Loan\'s Admin',
    nav: {
      dashboard: 'Dashboard',
      clients: 'Clients',
      coaches: 'Coaches',
      exercises: 'Exercises',
      plans: 'Plans',
      billing: 'Billing',
      settings: 'Settings'
    },
    dashboard: {
      title: 'Overview',
      sub: 'Loan\'s App pulse, real time',
      activeUsers: 'Active users',
      mrr: 'MRR',
      churn: '30d churn',
      newSignups: 'New signups',
      recentClients: 'Recent clients',
      recentActivity: 'Recent activity'
    },
    clients: {
      title: 'Clients',
      sub: 'Manage permissions, status and access',
      search: 'Search client...',
      add: 'Add client',
      name: 'Name',
      email: 'Email',
      coach: 'Coach',
      plan: 'Plan',
      status: 'Status',
      joined: 'Joined',
      actions: 'Actions',
      active: 'Active',
      paused: 'Paused',
      cancelled: 'Cancelled',
      view: 'View',
      edit: 'Edit',
      delete: 'Delete',
      confirmDelete: 'Are you sure? This is permanent.'
    },
    exercises: {
      title: 'Exercise library',
      sub: 'GIFs hosted on Cloudflare R2 — 200 exercises',
      add: 'Add exercise',
      uploadHint: 'Drag GIFs or click to upload',
      group: 'Muscle group',
      equipment: 'Equipment',
      difficulty: 'Difficulty'
    }
  },
  checkout: {
    title: 'Almost there',
    sub: 'Loan\'s App Pro — $100/mo',
    summary: 'Order summary',
    plan: 'Pro monthly',
    tax: 'Tax calculated next step',
    total: 'Total today',
    pay: 'Pay with Stripe',
    cancel: 'Cancel any time. 7-day refund.',
    secured: 'Secure payment by Stripe'
  }
};
