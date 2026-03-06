import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { Trophy, TrendingUp, Star, Quote } from "lucide-react";

export default function SuccessStoriesPage() {
  const majorTransfers = [
    {
      player: "Marcos Silva",
      from: "AS Roma",
      to: "FC Barcelona",
      fee: "\u20AC78M",
      year: "2023",
      image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600&h=400&fit=crop",
      description: "One of the biggest transfers in La Liga history, securing Marcos Silva as Barcelona's new talisman.",
    },
    {
      player: "Lucas Andersson",
      from: "RB Leipzig",
      to: "Manchester City",
      fee: "\u20AC62M",
      year: "2024",
      image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&h=400&fit=crop",
      description: "A landmark Premier League move that established Andersson as one of Europe's top midfielders.",
    },
    {
      player: "Santiago Morales",
      from: "Sevilla FC",
      to: "Atletico Madrid",
      fee: "\u20AC55M",
      year: "2023",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop",
      description: "A strategic move within La Liga that paired Morales with Simeone's winning mentality.",
    },
    {
      player: "Jean-Baptiste Kouame",
      from: "Lille OSC",
      to: "Juventus",
      fee: "\u20AC48M",
      year: "2023",
      image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=600&h=400&fit=crop",
      description: "A Serie A blockbuster that brought one of Africa's finest defenders to Turin.",
    },
  ];

  const achievements = [
    { player: "Marcos Silva", achievement: "La Liga Top Scorer 2024 & 2025", icon: Trophy },
    { player: "Kenji Nakamura", achievement: "Bundesliga Goalkeeper of the Year 2025", icon: Star },
    { player: "Lucas Andersson", achievement: "Premier League Player of the Month (3x)", icon: TrendingUp },
    { player: "Omar Hassan", achievement: "Bundesliga Young Player of the Month", icon: Star },
    { player: "Jean-Baptiste Kouame", achievement: "AFCON Best Defender 2025", icon: Trophy },
    { player: "David Chen", achievement: "Asian Cup Golden Ball Winner", icon: Trophy },
  ];

  const testimonials = [
    {
      quote: "Citron Sports Management Group transformed my career. Their guidance and negotiation skills secured a move I never thought possible. They truly care about their players.",
      name: "Marcos Silva",
      role: "FC Barcelona",
      image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=100&h=100&fit=crop",
    },
    {
      quote: "From the moment I signed with Citron, I knew I was in good hands. They managed everything professionally and always had my best interests at heart.",
      name: "Lucas Andersson",
      role: "Manchester City",
      image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=100&h=100&fit=crop",
    },
    {
      quote: "As a young player from Nigeria, Citron Sports Management Group gave me the platform and support to pursue my dream in European football. I am forever grateful.",
      name: "Yusuf Okafor",
      role: "Ajax Amsterdam",
      image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=100&h=100&fit=crop",
    },
    {
      quote: "The legal and financial team at Citron is exceptional. They protected my interests and ensured I was set up for long-term success both on and off the pitch.",
      name: "David Chen",
      role: "Tottenham Hotspur",
      image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=100&h=100&fit=crop",
    },
  ];

  return (
    <>
      <PageHero
        title="Success Stories"
        subtitle="Celebrating the achievements of our players and the milestones that define our agency."
        backgroundImage="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&h=600&fit=crop"
      />

      {/* Major Transfers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Major Transfers" subtitle="Landmark deals that shaped careers and made headlines across the football world." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {majorTransfers.map((transfer) => (
              <div key={transfer.player} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={transfer.image}
                    alt={transfer.player}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between text-white">
                      <h3 className="text-xl font-bold">{transfer.player}</h3>
                      <span className="bg-accent text-primary text-sm font-bold px-3 py-1 rounded-full">{transfer.fee}</span>
                    </div>
                    <p className="text-sm text-gray-300 mt-1">{transfer.from} &rarr; {transfer.to} ({transfer.year})</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600">{transfer.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Player Achievements" subtitle="Individual accolades and awards won by our represented players." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{item.player}</h3>
                  <p className="text-sm text-gray-600 mt-1">{item.achievement}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What Our Players Say" subtitle="Hear directly from the athletes who trust Citron Sports Management Group with their careers." light />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/15 transition-colors">
                <Quote size={32} className="text-accent/50 mb-4" />
                <p className="text-gray-200 italic mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" sizes="48px" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-accent">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
