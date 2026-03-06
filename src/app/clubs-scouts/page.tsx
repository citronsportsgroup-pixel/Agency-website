"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { players } from "@/data/players";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { Search, Users, Database, Handshake, ArrowRight, MapPin, TrendingUp } from "lucide-react";

export default function ClubsScoutsPage() {
  const availablePlayers = players.filter((p) => p.transferStatus === "Available" || p.transferStatus === "In Negotiation" || p.transferStatus === "Free Agent");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = availablePlayers.filter((p) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.position.toLowerCase().includes(q) || p.nationality.toLowerCase().includes(q);
  });

  const services = [
    { icon: Users, title: "Available Players", desc: "Browse our roster of players currently available for transfer, loan, or free agent signings." },
    { icon: Search, title: "Recruitment Services", desc: "Leverage our global scouting network to find the perfect player for your team's needs." },
    { icon: Database, title: "Scout Database Access", desc: "Access our comprehensive database of player profiles, statistics, and performance analytics." },
    { icon: Handshake, title: "Partnership Opportunities", desc: "Explore strategic partnerships with Citron Sports Management Group for long-term recruitment solutions." },
  ];

  return (
    <>
      <PageHero
        title="Clubs & Scouts"
        subtitle="Connect with world-class talent. Our dedicated services help clubs and scouts find the perfect players."
        backgroundImage="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=1920&h=600&fit=crop"
      />

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Services for Clubs & Scouts" subtitle="Tailored solutions to meet your recruitment and scouting needs." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100 group hover:-translate-y-1">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <service.icon size={28} className="text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Players */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Available Players" subtitle="Players currently available for transfer or open to new opportunities." />
          <div className="relative max-w-md mx-auto mb-10">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search available players..."
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((player) => (
              <Link key={player.id} href={`/players/${player.id}`} className="group">
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all group-hover:-translate-y-1 flex">
                  <div className="relative w-32 flex-shrink-0">
                    <Image src={player.image} alt={player.name} fill className="object-cover" sizes="128px" />
                  </div>
                  <div className="p-5 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-2 h-2 rounded-full ${player.transferStatus === "Available" ? "bg-green-500" : player.transferStatus === "Free Agent" ? "bg-purple-500" : "bg-yellow-500"}`} />
                      <span className="text-xs text-gray-500">{player.transferStatus}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">{player.name}</h3>
                    <p className="text-sm text-gray-500">{player.position} &middot; Age {player.age}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="flex items-center gap-1 text-xs text-gray-400"><MapPin size={12} />{player.nationality}</span>
                      <span className="flex items-center gap-1 text-xs font-semibold text-primary"><TrendingUp size={12} />{player.marketValue}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-10">No available players matching your search.</p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Looking for Specific Talent?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Contact our recruitment team to discuss your specific requirements. We&apos;ll work with you to identify the perfect players for your squad.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-light transition-colors">
            Contact Our Team <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
