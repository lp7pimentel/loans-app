// Mock data the prototype runs on. Replace with Supabase queries later.

export type Exercise = {
  id: string;
  name: string;
  group: 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core' | 'cardio';
  equipment: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  // GIF URL — placeholder. Replace with real Cloudflare R2 URL.
  gifUrl: string;
  // Default prescription
  sets: number;
  reps: string;
  rest: string;
  instructions: string;
};

export const exercises: Exercise[] = [
  {
    id: 'flat-bench-press',
    name: 'Supino reto',
    group: 'chest',
    equipment: 'Barra',
    difficulty: 4,
    gifUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    sets: 4,
    reps: '8-10',
    rest: '90s',
    instructions:
      'Mantenha as escápulas retraídas e os pés firmes no chão. Desça a barra controlado até tocar o peito.'
  },
  {
    id: 'fly-halter',
    name: 'Fly com Halter',
    group: 'chest',
    equipment: 'Halter',
    difficulty: 3,
    gifUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800',
    sets: 3,
    reps: '12',
    rest: '60s',
    instructions: 'Cotovelos levemente flexionados, abertura ampla sentindo alongamento no peitoral.'
  },
  {
    id: 'elevation-frontal',
    name: 'Elevação Frontal',
    group: 'shoulders',
    equipment: 'Halter',
    difficulty: 2,
    gifUrl: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=800',
    sets: 3,
    reps: '12',
    rest: '45s',
    instructions: 'Eleve até a altura dos ombros, sem balançar o tronco.'
  },
  {
    id: 'pull-up',
    name: 'Barra fixa',
    group: 'back',
    equipment: 'Barra fixa',
    difficulty: 5,
    gifUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=800',
    sets: 4,
    reps: '6-8',
    rest: '120s',
    instructions: 'Pegada pronada, suba até o queixo passar da barra.'
  },
  {
    id: 'squat',
    name: 'Agachamento livre',
    group: 'legs',
    equipment: 'Barra',
    difficulty: 5,
    gifUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800',
    sets: 5,
    reps: '5',
    rest: '180s',
    instructions: 'Desça até as coxas paralelas ao chão, mantendo a coluna neutra.'
  },
  {
    id: 'deadlift',
    name: 'Levantamento terra',
    group: 'back',
    equipment: 'Barra',
    difficulty: 5,
    gifUrl: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=800',
    sets: 4,
    reps: '5',
    rest: '180s',
    instructions: 'Inicie com a barra próxima às canelas, escápulas retraídas.'
  },
  {
    id: 'bicep-curl',
    name: 'Rosca direta',
    group: 'arms',
    equipment: 'Barra',
    difficulty: 2,
    gifUrl: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=800',
    sets: 3,
    reps: '10-12',
    rest: '60s',
    instructions: 'Cotovelos colados ao tronco. Sem balanço.'
  },
  {
    id: 'tricep-rope',
    name: 'Tríceps na corda',
    group: 'arms',
    equipment: 'Polia',
    difficulty: 2,
    gifUrl: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=800',
    sets: 3,
    reps: '12',
    rest: '45s',
    instructions: 'Estenda totalmente, separando a corda no final.'
  },
  {
    id: 'plank',
    name: 'Prancha',
    group: 'core',
    equipment: 'Peso corporal',
    difficulty: 2,
    gifUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800',
    sets: 3,
    reps: '60s',
    rest: '30s',
    instructions: 'Mantenha o corpo alinhado da cabeça aos calcanhares.'
  },
  {
    id: 'leg-press',
    name: 'Leg press 45°',
    group: 'legs',
    equipment: 'Máquina',
    difficulty: 3,
    gifUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800',
    sets: 4,
    reps: '12',
    rest: '90s',
    instructions: 'Pés na largura dos ombros, joelhos alinhados aos pés.'
  },
  {
    id: 'lat-pulldown',
    name: 'Puxada alta',
    group: 'back',
    equipment: 'Polia',
    difficulty: 3,
    gifUrl: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=800',
    sets: 4,
    reps: '10',
    rest: '75s',
    instructions: 'Puxe até o peito, peito estufado, escápulas retraídas.'
  },
  {
    id: 'lunges',
    name: 'Avanço',
    group: 'legs',
    equipment: 'Halter',
    difficulty: 3,
    gifUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800',
    sets: 3,
    reps: '12 cada',
    rest: '60s',
    instructions: 'Passada longa, joelho da frente alinhado ao tornozelo.'
  }
];

export type Meal = {
  id: string;
  type: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  name: string;
  items: string[];
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  imageColor: string;
};

export const meals: Meal[] = [
  {
    id: 'power-bowl',
    type: 'breakfast',
    name: 'Power Bowl',
    items: ['1 Copo salada de frutas com granola', '2 Ovos', '1 Colher de manteiga', 'Café Preto'],
    calories: 520,
    protein: 35,
    carbs: 60,
    fat: 15,
    imageColor: '#CA9345'
  },
  {
    id: 'lunch-grilled-chicken',
    type: 'lunch',
    name: 'Frango grelhado com arroz',
    items: ['200g frango', '150g arroz integral', 'Salada verde', 'Azeite'],
    calories: 720,
    protein: 65,
    carbs: 70,
    fat: 18,
    imageColor: '#47B9D3'
  },
  {
    id: 'snack-shake',
    type: 'snack',
    name: 'Shake proteico',
    items: ['Whey 30g', '1 Banana', 'Aveia 30g', 'Pasta de amendoim'],
    calories: 380,
    protein: 35,
    carbs: 40,
    fat: 10,
    imageColor: '#E3E865'
  },
  {
    id: 'dinner-salmon',
    type: 'dinner',
    name: 'Salmão com batata-doce',
    items: ['180g salmão', '200g batata-doce', 'Brócolis', 'Limão'],
    calories: 580,
    protein: 45,
    carbs: 50,
    fat: 22,
    imageColor: '#05DF72'
  }
];

export type FeedPost = {
  id: string;
  author: { name: string; initials: string; tint: string };
  timeAgo: string;
  body: string;
  reactions: { likes: number; comments: number };
  imageColor?: string;
};

export const feedPosts: FeedPost[] = [
  {
    id: 'p1',
    author: { name: 'Ramon Dino', initials: 'RD', tint: '#129916' },
    timeAgo: '2',
    body: 'Galera, lembrete: descanso é parte do treino. Quem ainda não fez Check Shape esse mês, hoje é o dia.',
    reactions: { likes: 142, comments: 18 },
    imageColor: '#129916'
  },
  {
    id: 'p2',
    author: { name: 'Marina Silva', initials: 'MS', tint: '#CA9345' },
    timeAgo: '4',
    body: 'Concluí o treino A com PR no supino! 🔥 Coach mandou bem na progressão.',
    reactions: { likes: 89, comments: 12 }
  },
  {
    id: 'p3',
    author: { name: 'João Pereira', initials: 'JP', tint: '#47B9D3' },
    timeAgo: '7',
    body: 'Dúvida — alguém tem dica de pré-treino que não dê taquicardia? Café tá pesado pra mim.',
    reactions: { likes: 34, comments: 27 }
  }
];

export type Client = {
  id: string;
  name: string;
  email: string;
  coach: string;
  plan: 'pro';
  status: 'active' | 'paused' | 'cancelled';
  joined: string;
  initials: string;
  tint: string;
};

export const clients: Client[] = [
  { id: 'c1', name: 'Marina Silva', email: 'marina@example.com', coach: 'Ramon Dino', plan: 'pro', status: 'active', joined: '2024-01-12', initials: 'MS', tint: '#CA9345' },
  { id: 'c2', name: 'João Pereira', email: 'joao.p@example.com', coach: 'Ramon Dino', plan: 'pro', status: 'active', joined: '2024-02-03', initials: 'JP', tint: '#47B9D3' },
  { id: 'c3', name: 'Ana Costa', email: 'ana.c@example.com', coach: 'Carla Mendes', plan: 'pro', status: 'paused', joined: '2024-03-21', initials: 'AC', tint: '#E3E865' },
  { id: 'c4', name: 'Lucas Ribeiro', email: 'lucas.r@example.com', coach: 'Ramon Dino', plan: 'pro', status: 'active', joined: '2024-04-08', initials: 'LR', tint: '#05DF72' },
  { id: 'c5', name: 'Beatriz Almeida', email: 'bea@example.com', coach: 'Carla Mendes', plan: 'pro', status: 'active', joined: '2024-04-19', initials: 'BA', tint: '#A6F3A8' },
  { id: 'c6', name: 'Pedro Souza', email: 'pedro.s@example.com', coach: 'Ramon Dino', plan: 'pro', status: 'cancelled', joined: '2024-05-02', initials: 'PS', tint: '#CA9345' },
  { id: 'c7', name: 'Camila Rocha', email: 'cami@example.com', coach: 'Ramon Dino', plan: 'pro', status: 'active', joined: '2024-05-30', initials: 'CR', tint: '#47B9D3' },
  { id: 'c8', name: 'Rafael Lima', email: 'rafa.l@example.com', coach: 'Carla Mendes', plan: 'pro', status: 'active', joined: '2024-06-14', initials: 'RL', tint: '#129916' }
];

export const dashboardStats = {
  activeUsers: 1247,
  mrr: 124700,
  churn: 2.4,
  newSignups: 87,
  trend: [12, 18, 22, 19, 28, 35, 32, 41, 48, 52, 58, 67, 72, 78]
};
