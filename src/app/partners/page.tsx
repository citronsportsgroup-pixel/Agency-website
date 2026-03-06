import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";
import { Building2, Megaphone, Dumbbell, Tv, ArrowRight, Handshake } from "lucide-react";

export default function PartnersPage() {
  const clubPartners = [
    { name: "FC Barcelona", league: "La Liga", country: "Spain" },
    { name: "Manchester City", league: "Premier League", country: "England" },
    { name: "Bayern Munich", league: "Bundesliga", country: "Germany" },
    { name: "Juventus", league: "Serie A", country: "Italy" },
    { name: "Paris Saint-Germain", league: "Ligue 1", country: "France" },
    { name: "Ajax Amsterdam", league: "Eredivisie", country: "Netherlands" },
    { name: "Borussia Dortmund", league: "Bundesliga", country: "Germany" },
    { name: "Atletico Madrid", league: "La Liga", country: "Spain" },
    { name: "AC Milan", league: "Serie A", country: "Italy" },
    { name: "Tottenham Hotspur", league: "Premier League", country: "England" },
    { name: "Bayer Leverkusen", league: "Bundesliga", country: "Germany" },
    { name: "Sporting CP", league: "Primeira Liga", country: "Portugal" },
  ];

  const sponsors = [
    { name: "Nike", type: "Official Kit Partner" },
    { name: "Adidas", type: "Equipment Partner" },
    { name: "Puma", type: "Footwear Partner" },
    { name: "New Balance", type: "Lifestyle Partner" },
    { name: "EA Sports", type: "Digital Partner" },
    { name: "Gatorade", type: "Nutrition Partner" },
  ];

  const trainingPartners = [
    { name: "Performance Lab Pro", desc: "Cutting-edge performance analytics and training technology." },
    { name: "Elite Football Academy", desc: "Youth development programs and coaching education." },
    { name: "Sports Science Institute", desc: "Research-driven training methodologies and injury prevention." },
    { name: "Global Fitness Hub", desc: "State-of-the-art training facilities across Europe." },
  ];

  const mediaPartners = [
    { name: "Sky Sports", desc: "Broadcast coverage and player media appearances." },
    { name: "ESPN", desc: "Global sports media and content creation." },
    { name: "DAZN", desc: "Streaming platform and digital content distribution." },
    { name: "The Athletic", desc: "In-depth journalism and player feature stories." },
  ];

  const partnerCategories = [
    { icon: Building2, title: "Club Partners", desc: "Strong relationships with top clubs worldwide.", count: clubPartners.length },
    { icon: Megaphone, title: "Sponsors", desc: "Global brand partnerships and endorsement deals.", count: sponsors.length },
    { icon: Dumbbell, title: "Training Partners", desc: "Elite facilities and performance programs.", count: trainingPartners.length },
    { icon: Tv, title: "Media Partners", desc: "Global coverage and content creation.", count: mediaPartners.length },
  ];

  return (
    <>
      <PageHero
        title="Our Partners"
        subtitle="Collaborating with the world's leading clubs, brands, and organizations to deliver excellence."
        backgroundImage="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=1920&h=600&fit=crop"
      />

      {/* Overview Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerCategories.map((cat) => (
              <div key={cat.title} className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                <cat.icon size={36} className="text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900">{cat.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{cat.desc}</p>
                <div className="text-3xl font-bold text-accent mt-4">{cat.count}+</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Club Partners */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Club Partners" subtitle="We maintain strong relationships with top football clubs across Europe and beyond." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {clubPartners.map((club) => (
              <div key={club.name} className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Building2 size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{club.name}</h4>
                  <p className="text-xs text-gray-500">{club.league} &middot; {club.country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Sponsors" subtitle="Partnering with global brands to create value for our players and the agency." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sponsors.map((sponsor) => (
              <div key={sponsor.name} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
                <div className="text-2xl font-bold text-primary mb-2">{sponsor.name}</div>
                <p className="text-sm text-gray-500">{sponsor.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Partners */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Training Partners" subtitle="Access to world-class training facilities and performance programs." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {trainingPartners.map((partner) => (
              <div key={partner.name} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Dumbbell size={24} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{partner.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">{partner.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Partners */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Media Partners" subtitle="Ensuring our players and agency receive top-tier media coverage worldwide." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {mediaPartners.map((partner) => (
              <div key={partner.name} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Tv size={24} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{partner.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">{partner.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Handshake size={48} className="text-accent mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Become a Partner</h2>
          <p className="text-lg text-gray-300 mb-8">
            Interested in partnering with Citron Sports Management Group? We&apos;re always looking for strategic collaborations.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-light transition-colors">
            Contact Us <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
