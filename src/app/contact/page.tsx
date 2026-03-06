"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { Mail, Phone, MapPin, Clock, Send, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<"general" | "player" | "club">("general");
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "", playerName: "", position: "", clubName: "", league: "" });

  const offices = [
    { city: "Paris, France", address: "120 Avenue des Champs-Elysees, 75008", phone: "+33 1 44 55 66 77", role: "Global Headquarters" },
    { city: "London, England", address: "45 Mayfair Lane, W1K 3QB", phone: "+44 20 7123 4567", role: "Premier League Operations" },
    { city: "Madrid, Spain", address: "Calle de Serrano 82, 28006", phone: "+34 91 234 5678", role: "La Liga Operations" },
    { city: "Munich, Germany", address: "Maximilianstrasse 15, 80539", phone: "+49 89 1234 5678", role: "Bundesliga & Serie A" },
  ];

  const tabs = [
    { label: "General Inquiry", value: "general" as const },
    { label: "Player Inquiry", value: "player" as const },
    { label: "Club Inquiry", value: "club" as const },
  ];

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with Citron Sports Management Group. We are here to help players, clubs, and partners."
        backgroundImage="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=1920&h=600&fit=crop"
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <div className="w-16 h-1 bg-accent rounded-full mb-8" />

              {/* Tabs */}
              <div className="flex gap-2 mb-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setActiveTab(tab.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.value ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name *" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <input type="email" placeholder="Email Address *" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    <input type="text" placeholder="Subject *" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                  </div>

                  {activeTab === "player" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input type="text" placeholder="Player Name" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={form.playerName} onChange={(e) => setForm({ ...form, playerName: e.target.value })} />
                      <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-500" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })}>
                        <option value="">Position</option>
                        <option value="goalkeeper">Goalkeeper</option>
                        <option value="defender">Defender</option>
                        <option value="midfielder">Midfielder</option>
                        <option value="forward">Forward</option>
                      </select>
                    </div>
                  )}

                  {activeTab === "club" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input type="text" placeholder="Club Name" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={form.clubName} onChange={(e) => setForm({ ...form, clubName: e.target.value })} />
                      <input type="text" placeholder="League / Division" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" value={form.league} onChange={(e) => setForm({ ...form, league: e.target.value })} />
                    </div>
                  )}

                  <textarea placeholder="Your Message *" rows={6} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                    <Send size={18} /> Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-8">
              <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Contact Information</h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-3">
                    <MapPin size={20} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Headquarters</p>
                      <p className="text-sm text-gray-600">120 Avenue des Champs-Elysees, 75008 Paris, France</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone size={20} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Phone</p>
                      <p className="text-sm text-gray-600">+33 1 44 55 66 77</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail size={20} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Email</p>
                      <p className="text-sm text-gray-600">info@citronsportsgroup.com</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={20} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Business Hours</p>
                      <p className="text-sm text-gray-600">Mon-Fri: 9:00 AM - 6:00 PM CET</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-accent hover:text-primary transition-colors text-gray-600">
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Offices" subtitle="Visit us at any of our global office locations." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office) => (
              <div key={office.city} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <MapPin size={20} className="text-primary" />
                </div>
                <h3 className="font-bold text-gray-900">{office.city}</h3>
                <p className="text-xs text-accent font-medium">{office.role}</p>
                <p className="text-sm text-gray-600 mt-2">{office.address}</p>
                <p className="text-sm text-gray-600 mt-1">{office.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
