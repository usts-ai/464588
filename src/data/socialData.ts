// Données mockées pour le dashboard de gestion des réseaux sociaux

export interface PostType {
  id: string;
  content: string;
  media?: string;
  platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin';
  scheduledDate: string;
  status: 'scheduled' | 'published' | 'draft';
  engagement?: {
    likes: number;
    comments: number;
    shares: number;
  };
}

export interface AnalyticsType {
  platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin';
  followers: number[];
  engagement: number[];
  reach: number[];
  dates: string[];
}

export interface NotificationType {
  id: string;
  type: 'comment' | 'mention' | 'message' | 'like';
  platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin';
  content: string;
  user: string;
  date: string;
  isRead: boolean;
}

// Posts mockés
export const mockPosts: PostType[] = [
  {
    id: '1',
    content: "Découvrez nos dernières stratégies de communication digitale dans notre nouvel article de blog ! #CommunicationDigitale #Stratégie",
    media: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    platform: 'twitter',
    scheduledDate: '2025-09-12T10:00:00',
    status: 'scheduled',
    engagement: {
      likes: 0,
      comments: 0,
      shares: 0
    }
  },
  {
    id: '2',
    content: "Comment optimiser votre présence sur les réseaux sociaux en 2025 ? Nos consultants vous partagent leurs meilleures astuces pour maximiser votre impact digital ! #ConseilsSociaux #StratégieDigitale",
    media: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    platform: 'facebook',
    scheduledDate: '2025-09-11T15:30:00',
    status: 'scheduled',
    engagement: {
      likes: 0,
      comments: 0,
      shares: 0
    }
  },
  {
    id: '3',
    content: "Notre équipe de consultants en communication vous accompagne dans l'élaboration de votre stratégie de contenu pour booster votre visibilité en ligne.",
    media: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    platform: 'linkedin',
    scheduledDate: '2025-09-10T08:15:00',
    status: 'published',
    engagement: {
      likes: 47,
      comments: 12,
      shares: 8
    }
  },
  {
    id: '4',
    content: "Nouveau projet en cours : refonte complète de l'identité digitale pour @ClientMystere ! Restez connectés pour découvrir le résultat final prochainement. #Communication #Branding",
    media: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    platform: 'instagram',
    scheduledDate: '2025-09-09T18:00:00',
    status: 'published',
    engagement: {
      likes: 124,
      comments: 23,
      shares: 5
    }
  },
  {
    id: '5',
    content: "Rejoignez notre webinaire gratuit ce jeudi à 14h : 'Les tendances de communication à suivre en 2025'. Inscrivez-vous via le lien dans notre bio ! #Webinaire #Formation",
    platform: 'instagram',
    scheduledDate: '2025-09-15T09:00:00',
    status: 'draft'
  }
];

// Données d'analytique mockées
export const mockAnalytics: AnalyticsType[] = [
  {
    platform: 'facebook',
    followers: [1200, 1250, 1310, 1390, 1420, 1470, 1500],
    engagement: [3.2, 3.5, 3.1, 3.8, 4.1, 3.9, 4.3],
    reach: [2500, 2700, 2400, 3100, 3400, 3200, 3600],
    dates: ['4 Sep', '5 Sep', '6 Sep', '7 Sep', '8 Sep', '9 Sep', '10 Sep']
  },
  {
    platform: 'twitter',
    followers: [850, 870, 900, 920, 940, 970, 990],
    engagement: [2.1, 2.3, 2.0, 2.5, 2.7, 2.4, 2.8],
    reach: [1800, 1950, 1750, 2100, 2300, 2200, 2500],
    dates: ['4 Sep', '5 Sep', '6 Sep', '7 Sep', '8 Sep', '9 Sep', '10 Sep']
  },
  {
    platform: 'instagram',
    followers: [2100, 2150, 2200, 2280, 2350, 2400, 2480],
    engagement: [4.7, 4.9, 4.5, 5.2, 5.6, 5.3, 5.8],
    reach: [4200, 4500, 4100, 5000, 5400, 5200, 5700],
    dates: ['4 Sep', '5 Sep', '6 Sep', '7 Sep', '8 Sep', '9 Sep', '10 Sep']
  },
  {
    platform: 'linkedin',
    followers: [750, 770, 790, 810, 830, 860, 880],
    engagement: [1.9, 2.0, 1.8, 2.2, 2.4, 2.3, 2.5],
    reach: [1500, 1600, 1450, 1750, 1900, 1850, 2000],
    dates: ['4 Sep', '5 Sep', '6 Sep', '7 Sep', '8 Sep', '9 Sep', '10 Sep']
  }
];

// Notifications mockées
export const mockNotifications: NotificationType[] = [
  {
    id: '1',
    type: 'comment',
    platform: 'linkedin',
    content: "Excellente présentation de vos services ! Je serais intéressé par un rendez-vous.",
    user: "Marc Dupont",
    date: "2025-09-10T10:15:00",
    isRead: false
  },
  {
    id: '2',
    type: 'mention',
    platform: 'twitter',
    content: "@ConsultantComm votre dernier article sur les stratégies de communication est très pertinent !",
    user: "Sophie Martin",
    date: "2025-09-10T09:30:00",
    isRead: false
  },
  {
    id: '3',
    type: 'like',
    platform: 'instagram',
    content: "a aimé votre publication sur la refonte d'identité digitale",
    user: "Alexandre Lefebvre",
    date: "2025-09-09T18:45:00",
    isRead: true
  },
  {
    id: '4',
    type: 'message',
    platform: 'facebook',
    content: "Bonjour, j'aimerais en savoir plus sur vos tarifs de consultation.",
    user: "Emma Petit",
    date: "2025-09-09T16:20:00",
    isRead: true
  },
  {
    id: '5',
    type: 'comment',
    platform: 'facebook',
    content: "Je viens de m'inscrire à votre webinaire, j'ai hâte d'y participer !",
    user: "Thomas Dubois",
    date: "2025-09-09T14:10:00",
    isRead: true
  }
];

// Données de performance générales
export const overallPerformance = {
  totalFollowers: 5850,
  followerGrowth: 7.2,
  averageEngagement: 4.1,
  totalReach: 14800,
  reachGrowth: 12.5
};

// Meilleurs moments pour publier
export const bestPostingTimes = {
  facebook: ['10:00', '15:00', '20:00'],
  twitter: ['8:00', '12:00', '17:00'],
  instagram: ['12:00', '18:00', '21:00'],
  linkedin: ['9:00', '14:00', '16:30']
};

// Données pour le calendrier de contenu
export const contentCalendar = [
  {
    date: '2025-09-11',
    events: [
      { time: '10:00', platform: 'twitter', type: 'Publication' },
      { time: '15:30', platform: 'facebook', type: 'Publication' }
    ]
  },
  {
    date: '2025-09-12',
    events: [
      { time: '12:00', platform: 'instagram', type: 'Story' },
      { time: '14:00', platform: 'linkedin', type: 'Publication' }
    ]
  },
  {
    date: '2025-09-13',
    events: []
  },
  {
    date: '2025-09-14',
    events: [
      { time: '09:00', platform: 'facebook', type: 'Publication' },
    ]
  },
  {
    date: '2025-09-15',
    events: [
      { time: '09:00', platform: 'instagram', type: 'Publication' },
      { time: '14:00', platform: 'twitter', type: 'Webinaire' }
    ]
  }
];
