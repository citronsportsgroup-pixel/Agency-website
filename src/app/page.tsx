"use client";

import Image from "next/image";
import Link from "next/link";
import { players } from "@/data/players";
import { news } from "@/data/news";
import PlayerCard from "@/components/PlayerCard";
import SectionHeading from "@/components/SectionHeading";
import {
  ArrowRight, Users, FileText, TrendingUp, Shield, Star, Globe, Trophy, Send,
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const featuredPlayers = players.filter((p) => p.isElite).slice(0, 4);
  const latestNews = news.slice(0, 3);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", position: "", message: "" });

  const services = [
    { icon: Users, title: "Player Representation", desc: "Full-service representation for professional footballers at every level." },
    { icon: FileText, title: "Contract Negotiation", desc: "Expert negotiation to secure the best terms for your career." },
    { icon: TrendingUp, title: "Transfer Management", desc: "Strategic management of transfers to maximize career potential." },
    { icon: Shield, title: "Legal & Financial", desc: "Comprehensive legal and financial advisory services." },
    { icon: Star, title: "Brand Management", desc: "Build and grow your personal brand on and off the pitch." },
    { icon: Globe, title: "Global Network", desc: "Access to clubs, scouts, and opportunities worldwide." },
  ];

  const stats = [
    { value: "200+", label: "Players Represented" },
    { value: "\u20AC2B+", label: "Total Transfer Value" },
    { value: "50+", label: "Partner Clubs" },
    { value: "30+", label: "Countries" },
  ];

  const partners = ["Nike", "Adidas", "Puma", "New Balance", "EA Sports", "Gatorade"];

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=1920&h=1080&fit=crop"
            alt="Football stadium"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
              <Trophy size={16} />
              Premier Football Agency
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Elevating Careers.{" "}
              <span className="text-accent">Building Legacies.</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Citron Sports Management Group is a world-class football agency representing elite and emerging talent across the globe. We build champions on and off the pitch.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Link href="/players" className="inline-flex items-center gap-2 bg-accent text-primary px-6 py-3 rounded-lg font-semibold hover:bg-accent-light transition-colors">
                Explore Our Players <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary-dark py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-accent">{stat.value}</div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Players */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Featured Players" subtitle="Meet some of our world-class athletes represented by Citron Sports Management Group." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPlayers.map((player) => (
              <PlayerCard key={player.id} player={player} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/players" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors">
              View All Players <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Services" subtitle="Comprehensive solutions to support every aspect of a footballer's career." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 group">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <service.icon size={28} className="text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
              All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Latest News" subtitle="Stay updated with the latest from Citron Sports Management Group." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestNews.map((item) => (
              <article key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative h-48 overflow-hidden">
                  <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-primary text-white text-xs font-medium px-2.5 py-1 rounded-full capitalize">{item.category.replace("-", " ")}</span>
                  </div>
                </div>
                <div className="p-6">
                  <time className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
                  <h3 className="text-lg font-bold text-gray-900 mt-2 group-hover:text-primary transition-colors line-clamp-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/news" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors">
              All News <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Scouting Form */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading title="Scouting Inquiry" subtitle="Are you a talented player looking for representation? Or a scout seeking top talent? Get in touch." centered={false} light />
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center gap-3"><div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center"><Star size={16} className="text-accent" /></div>Professional career guidance and support</li>
                <li className="flex items-center gap-3"><div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center"><Globe size={16} className="text-accent" /></div>Global network of clubs and opportunities</li>
                <li className="flex items-center gap-3"><div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center"><Shield size={16} className="text-accent" /></div>Full legal and contract protection</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-gray-500" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })}>
                    <option value="">Select Position</option>
                    <option value="goalkeeper">Goalkeeper</option>
                    <option value="defender">Defender</option>
                    <option value="midfielder">Midfielder</option>
                    <option value="forward">Forward</option>
                  </select>
                </div>
                <textarea placeholder="Tell us about yourself or your inquiry..." rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition resize-none" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                  <Send size={18} /> Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Trusted Partners" subtitle="We collaborate with the world's leading sports brands." />
          <div className="flex flex-wrap items-center justify-center gap-12">
            {partners.map((partner) => (
              <div key={partner} className="text-2xl font-bold text-gray-300 hover:text-accent transition-colors cursor-default">{partner}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
