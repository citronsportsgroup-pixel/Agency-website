"use client";

import { useState } from "react";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { GraduationCap, Target, TrendingUp, Star, CheckCircle, Send, ArrowRight } from "lucide-react";

export default function AcademyPage() {
  const [appForm, setAppForm] = useState({ name: "", email: "", age: "", nationality: "", position: "", experience: "", message: "" });

  const programs = [
    {
      icon: GraduationCap,
      title: "Youth Program",
      desc: "Our comprehensive youth program provides young players aged 14-19 with world-class coaching, education, and exposure to professional football environments.",
      features: ["Professional coaching staff", "Weekly training sessions", "Match day experience", "Educational support"],
    },
    {
      icon: Target,
      title: "Trials & Assessments",
      desc: "Regular trial events held across Europe, Africa, and South America give young players the opportunity to showcase their talent to our scouting team.",
      features: ["Open trial events", "Closed invite trials", "Video assessment program", "Regional combines"],
    },
    {
      icon: TrendingUp,
      title: "Development Pathway",
      desc: "A structured pathway from grassroots to professional football, with milestones, mentorship, and clear progression routes.",
      features: ["Skill development phases", "Physical conditioning", "Tactical education", "Mental preparation"],
    },
  ];

  const pathway = [
    { step: "01", title: "Application & Scouting", desc: "Submit your application or get identified through our global scouting network." },
    { step: "02", title: "Assessment & Trials", desc: "Participate in trials and comprehensive assessment of technical and physical abilities." },
    { step: "03", title: "Academy Enrollment", desc: "Selected players join our development program with personalized training plans." },
    { step: "04", title: "Professional Career", desc: "Transition to professional football with full agency representation and support." },
  ];

  return (
    <>
      <PageHero
        title="Academy & Youth Talent"
        subtitle="Nurturing the next generation of football stars through world-class development programs."
        backgroundImage="https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=1920&h=600&fit=crop"
      />

      {/* Programs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Programs" subtitle="Structured programs designed to develop young talent into professional footballers." />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div key={program.title} className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                  <program.icon size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-6">{program.desc}</p>
                <ul className="space-y-2">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Pathway */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Development Pathway" subtitle="Our proven pathway from grassroots to professional football." light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {pathway.map((step, i) => (
              <div key={step.step} className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-colors h-full">
                  <div className="text-4xl font-bold text-accent/30 mb-4">{step.step}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-300 text-sm">{step.desc}</p>
                </div>
                {i < pathway.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight size={24} className="text-accent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Image Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=600&fit=crop"
                alt="Young football players training"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Academy?</h2>
              <div className="w-16 h-1 bg-accent rounded-full mb-6" />
              <ul className="space-y-4">
                {[
                  "Access to professional coaching and training facilities",
                  "Direct pathway to representation by Citron Sports Management Group",
                  "Exposure to top clubs and scouts worldwide",
                  "Comprehensive support including education and wellbeing",
                  "Proven track record of developing professional players",
                  "International camps and tournament participation",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-600">
                    <Star size={18} className="text-accent mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Apply as a Player" subtitle="Think you have what it takes? Submit your application and our scouting team will review it." />
          <div className="bg-white rounded-xl shadow-lg p-8">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={appForm.name} onChange={(e) => setAppForm({ ...appForm, name: e.target.value })} />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={appForm.email} onChange={(e) => setAppForm({ ...appForm, email: e.target.value })} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input type="number" placeholder="Age" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={appForm.age} onChange={(e) => setAppForm({ ...appForm, age: e.target.value })} />
                <input type="text" placeholder="Nationality" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={appForm.nationality} onChange={(e) => setAppForm({ ...appForm, nationality: e.target.value })} />
                <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-500" value={appForm.position} onChange={(e) => setAppForm({ ...appForm, position: e.target.value })}>
                  <option value="">Position</option>
                  <option value="goalkeeper">Goalkeeper</option>
                  <option value="defender">Defender</option>
                  <option value="midfielder">Midfielder</option>
                  <option value="forward">Forward</option>
                </select>
              </div>
              <input type="text" placeholder="Current Club / Academy" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={appForm.experience} onChange={(e) => setAppForm({ ...appForm, experience: e.target.value })} />
              <textarea placeholder="Tell us about your football experience, achievements, and goals..." rows={5} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none" value={appForm.message} onChange={(e) => setAppForm({ ...appForm, message: e.target.value })} />
              <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                <Send size={18} /> Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
