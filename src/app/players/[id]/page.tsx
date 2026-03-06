import Image from "next/image";
import Link from "next/link";
import { players } from "@/data/players";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Calendar, Flag, TrendingUp, Play } from "lucide-react";

export function generateStaticParams() {
  return players.map((player) => ({ id: player.id }));
}

export default async function PlayerProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const player = players.find((p) => p.id === id);
  if (!player) notFound();

  const statusColors: Record<string, string> = {
    Available: "bg-green-500",
    "Under Contract": "bg-blue-500",
    "In Negotiation": "bg-yellow-500",
    "Free Agent": "bg-purple-500",
  };

  return (
    <>
      {/* Header */}
      <section className="bg-primary pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/players" className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-8">
            <ArrowLeft size={18} /> Back to Players
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-end">
            <div className="relative h-80 lg:h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src={player.image}
                alt={player.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
                priority
              />
              <div className="absolute top-4 right-4">
                <span className={`${statusColors[player.transferStatus]} text-white text-sm font-medium px-3 py-1.5 rounded-full`}>
                  {player.transferStatus}
                </span>
              </div>
            </div>
            <div className="lg:col-span-2 text-white">
              <div className="flex flex-wrap gap-2 mb-3">
                {player.isElite && <span className="bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full">ELITE</span>}
                {player.isYoungTalent && <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">YOUNG TALENT</span>}
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-2">{player.name}</h1>
              <p className="text-xl text-accent font-medium mb-6">{player.position}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar size={16} className="text-accent" />
                  <span>Age: {player.age}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Flag size={16} className="text-accent" />
                  <span>{player.nationality}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin size={16} className="text-accent" />
                  <span>{player.currentClub}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <TrendingUp size={16} className="text-accent" />
                  <span>{player.marketValue}</span>
                </div>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-accent">{player.stats.appearances}</div>
                  <div className="text-xs text-gray-400">Appearances</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-accent">{player.stats.goals}</div>
                  <div className="text-xs text-gray-400">Goals</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-accent">{player.stats.assists}</div>
                  <div className="text-xs text-gray-400">Assists</div>
                </div>
                {player.stats.cleanSheets !== undefined && (
                  <div className="bg-white/10 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-accent">{player.stats.cleanSheets}</div>
                    <div className="text-xs text-gray-400">Clean Sheets</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio & Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Bio */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Biography</h2>
              <div className="w-16 h-1 bg-accent rounded-full mb-6" />
              <p className="text-gray-600 text-lg leading-relaxed">{player.bio}</p>

              {/* Career History */}
              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Career History</h2>
              <div className="w-16 h-1 bg-accent rounded-full mb-6" />
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="py-3 px-4 text-sm font-semibold text-gray-700">Club</th>
                      <th className="py-3 px-4 text-sm font-semibold text-gray-700">Years</th>
                      <th className="py-3 px-4 text-sm font-semibold text-gray-700">Apps</th>
                      <th className="py-3 px-4 text-sm font-semibold text-gray-700">Goals</th>
                    </tr>
                  </thead>
                  <tbody>
                    {player.careerHistory.map((entry, i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-gray-900">{entry.club}</td>
                        <td className="py-3 px-4 text-gray-600">{entry.years}</td>
                        <td className="py-3 px-4 text-gray-600">{entry.appearances}</td>
                        <td className="py-3 px-4 text-gray-600">{entry.goals}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Video Highlights */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Video Highlights</h3>
                <ul className="space-y-3">
                  {player.videoHighlights.map((video, i) => (
                    <li key={i}>
                      <button className="flex items-center gap-3 w-full text-left text-gray-600 hover:text-primary transition-colors group">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Play size={16} className="text-primary" />
                        </div>
                        <span className="text-sm font-medium">{video}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Transfer Status */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Transfer Status</h3>
                <div className="flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full ${statusColors[player.transferStatus]}`} />
                  <span className="font-medium text-gray-700">{player.transferStatus}</span>
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  For transfer inquiries, please contact our team directly through our{" "}
                  <Link href="/contact" className="text-primary font-medium hover:text-accent transition-colors">
                    contact page
                  </Link>.
                </p>
              </div>

              {/* Inquiry CTA */}
              <Link
                href="/contact"
                className="block w-full text-center bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors"
              >
                Inquire About This Player
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
