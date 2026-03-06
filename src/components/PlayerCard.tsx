import Link from "next/link";
import Image from "next/image";
import type { Player } from "@/data/players";
import { MapPin, TrendingUp } from "lucide-react";

export default function PlayerCard({ player }: { player: Player }) {
  const statusColors: Record<string, string> = {
    Available: "bg-green-500",
    "Under Contract": "bg-blue-500",
    "In Negotiation": "bg-yellow-500",
    "Free Agent": "bg-purple-500",
  };

  return (
    <Link href={`/players/${player.id}`} className="group block">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
        <div className="relative h-56 overflow-hidden">
          <Image
            src={player.image}
            alt={player.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3 right-3">
            <span className={`${statusColors[player.transferStatus]} text-white text-xs font-medium px-2.5 py-1 rounded-full`}>
              {player.transferStatus}
            </span>
          </div>
          {player.isElite && (
            <div className="absolute top-3 left-3">
              <span className="bg-accent text-primary text-xs font-bold px-2.5 py-1 rounded-full">
                ELITE
              </span>
            </div>
          )}
          {player.isYoungTalent && (
            <div className="absolute top-3 left-3">
              <span className="bg-emerald-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                YOUNG TALENT
              </span>
            </div>
          )}
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
            {player.name}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{player.position}</p>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <MapPin size={12} />
              {player.currentClub}
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-primary">
              <TrendingUp size={12} />
              {player.marketValue}
            </div>
          </div>
          <div className="flex gap-4 mt-3 text-xs text-gray-500">
            <span>{player.stats.appearances} Apps</span>
            <span>{player.stats.goals} Goals</span>
            <span>{player.stats.assists} Assists</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
