"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { players } from "@/data/players";
import PlayerCard from "@/components/PlayerCard";
import PageHero from "@/components/PageHero";
import { Search, SlidersHorizontal } from "lucide-react";
import { Suspense } from "react";

function PlayersContent() {
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get("filter") || "all";
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [searchQuery, setSearchQuery] = useState("");

  const filters = [
    { label: "All Players", value: "all" },
    { label: "Elite", value: "elite" },
    { label: "Young Talents", value: "young" },
    { label: "Goalkeepers", value: "goalkeeper" },
    { label: "Defenders", value: "defender" },
    { label: "Midfielders", value: "midfielder" },
    { label: "Forwards", value: "forward" },
  ];

  const filteredPlayers = useMemo(() => {
    let result = players;
    if (activeFilter === "elite") result = result.filter((p) => p.isElite);
    else if (activeFilter === "young") result = result.filter((p) => p.isYoungTalent);
    else if (activeFilter !== "all") result = result.filter((p) => p.positionCategory === activeFilter);

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nationality.toLowerCase().includes(q) ||
          p.currentClub.toLowerCase().includes(q) ||
          p.position.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeFilter, searchQuery]);

  return (
    <>
      <PageHero
        title="Our Players"
        subtitle="Discover the talented footballers represented by Citron Sports Management Group across the globe."
        backgroundImage="https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=1920&h=600&fit=crop"
      />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, club, nationality, or position..."
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <SlidersHorizontal size={16} />
              <span>{filteredPlayers.length} players</span>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter.value
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Players Grid */}
          {filteredPlayers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPlayers.map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No players found matching your criteria.</p>
              <button
                onClick={() => { setActiveFilter("all"); setSearchQuery(""); }}
                className="mt-4 text-primary font-semibold hover:text-accent transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function PlayersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <PlayersContent />
    </Suspense>
  );
}
