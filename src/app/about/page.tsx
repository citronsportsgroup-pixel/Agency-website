import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { leadership, agents } from "@/data/team";
import { Globe, Target, Eye, Users, Award, Briefcase } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const offices = [
    { city: "Paris", country: "France", role: "Global Headquarters" },
    { city: "London", country: "England", role: "Premier League Operations" },
    { city: "Madrid", country: "Spain", role: "La Liga & Liga Portugal" },
    { city: "Munich", country: "Germany", role: "Bundesliga & Serie A" },
    { city: "Sao Paulo", country: "Brazil", role: "South American Operations" },
    { city: "Lagos", country: "Nigeria", role: "African Talent Development" },
  ];

  return (
    <>
      <PageHero
        title="About Citron Sports Management Group"
        subtitle="A premier football agency dedicated to elevating careers, building legacies, and shaping the future of football."
        backgroundImage="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&h=600&fit=crop"
      />

      {/* Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Agency Overview</h2>
              <div className="w-20 h-1 bg-accent rounded-full mb-6" />
              <p className="text-gray-600 mb-4">
                Founded in 2005, Citron Sports Management Group has grown to become one of the most respected football agencies in the world. We represent over 200 professional footballers across 30+ countries, with a combined transfer portfolio exceeding &euro;2 billion.
              </p>
              <p className="text-gray-600 mb-4">
                Our approach is built on trust, transparency, and an unwavering commitment to our clients&apos; success. We don&apos;t just negotiate contracts &mdash; we build careers, protect interests, and create lasting legacies.
              </p>
              <p className="text-gray-600">
                With offices across Europe, South America, and Africa, we maintain a truly global presence that allows us to identify talent, facilitate transfers, and create opportunities anywhere in the world.
              </p>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=600&fit=crop"
                alt="Football match"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-xl shadow-md">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Target size={28} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To provide world-class representation and holistic career management for professional footballers, ensuring they achieve their full potential on and off the pitch. We are committed to ethical practices, transparent dealings, and putting our clients&apos; interests first in every decision.
              </p>
            </div>
            <div className="bg-white p-10 rounded-xl shadow-md">
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                <Eye size={28} className="text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be the most trusted and innovative football agency in the world, setting new standards for player representation, talent development, and career management. We envision a future where every footballer has access to the guidance and support they need to succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Leadership Team" subtitle="Meet the experienced professionals who drive Citron Sports Management Group forward." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((member) => (
              <div key={member.name} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-accent font-medium">{member.role}</p>
                  <p className="text-sm text-gray-600 mt-3">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licensed Agents */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Licensed Agents" subtitle="Our globally licensed agents operate across every major football market." light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {agents.map((agent) => (
              <div key={agent.name} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors">
                <div className="relative w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={agent.image}
                    alt={agent.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <h3 className="text-lg font-bold text-white text-center">{agent.name}</h3>
                <p className="text-sm text-accent text-center font-medium">{agent.role}</p>
                <p className="text-sm text-gray-300 mt-3 text-center">{agent.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Network */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Global Network" subtitle="Strategic offices across six continents give us unparalleled access to football markets worldwide." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {offices.map((office) => (
              <div key={office.city} className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Globe size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{office.city}, {office.country}</h3>
                  <p className="text-sm text-gray-500">{office.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="Careers at Citron Sports Management Group" subtitle="Join our team of passionate professionals shaping the future of football." />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {[
              { icon: Users, title: "Collaborative Culture", desc: "Work alongside industry experts in a dynamic, supportive environment." },
              { icon: Award, title: "Growth Opportunities", desc: "Continuous learning, mentorship, and career advancement pathways." },
              { icon: Briefcase, title: "Global Exposure", desc: "Work across international markets and attend top football events." },
            ].map((perk) => (
              <div key={perk.title} className="bg-white p-8 rounded-xl shadow-md">
                <perk.icon size={32} className="text-accent mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">{perk.title}</h3>
                <p className="text-sm text-gray-600">{perk.desc}</p>
              </div>
            ))}
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors"
          >
            View Open Positions
          </Link>
        </div>
      </section>
    </>
  );
}
