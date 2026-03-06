export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const leadership: TeamMember[] = [
  {
    name: "Ricardo Fontaine",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    bio: "With over 25 years of experience in professional football management, Ricardo founded Citron Sports Management Group with a vision to revolutionize player representation. A former licensed FIFA agent, he has facilitated over €2 billion in career transfers.",
  },
  {
    name: "Elena Vasquez",
    role: "Chief Operating Officer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    bio: "Elena brings 18 years of sports business expertise to the agency. She oversees global operations and has been instrumental in expanding the agency's presence across four continents.",
  },
  {
    name: "Marcus Thompson",
    role: "Head of Scouting & Recruitment",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    bio: "A former professional footballer turned scout, Marcus leads our global scouting network. His eye for talent has discovered some of the brightest stars in modern football.",
  },
  {
    name: "Sophie Laurent",
    role: "Head of Legal Affairs",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    bio: "Sophie is a sports law specialist who manages all contractual and legal matters. She has negotiated some of the most complex transfer deals in recent football history.",
  },
];

export const agents: TeamMember[] = [
  {
    name: "James O'Brien",
    role: "Licensed Agent - Premier League",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
    bio: "James specializes in Premier League transfers and has built strong relationships with all 20 top-flight English clubs.",
  },
  {
    name: "Yvonne Osei",
    role: "Licensed Agent - African Markets",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop&crop=face",
    bio: "Yvonne manages our African talent pipeline, connecting emerging players from the continent with European opportunities.",
  },
  {
    name: "Hans Müller",
    role: "Licensed Agent - Bundesliga & Serie A",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face",
    bio: "Hans oversees operations in Germany and Italy, leveraging deep connections in both the Bundesliga and Serie A.",
  },
  {
    name: "Camila Rodriguez",
    role: "Licensed Agent - South America",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
    bio: "Camila manages our South American operations, identifying and developing talent from Brazil, Argentina, Colombia, and beyond.",
  },
];
