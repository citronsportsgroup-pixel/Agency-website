import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";
import {
  Users, FileText, TrendingUp, GraduationCap, Dumbbell, Brain, Heart,
  Megaphone, Palette, Smartphone, Scale, DollarSign, Calculator, ArrowRight,
} from "lucide-react";

export default function ServicesPage() {
  const serviceCategories = [
    {
      title: "Player Representation",
      description: "Complete career management and representation for professional footballers.",
      services: [
        { icon: Users, name: "Player Representation", desc: "Dedicated agents who advocate for your interests and manage every aspect of your football career." },
        { icon: FileText, name: "Contract Negotiation", desc: "Expert negotiation of employment contracts, ensuring the best financial terms and contractual protections." },
        { icon: TrendingUp, name: "Transfer Management", desc: "Strategic management of transfers between clubs, maximizing value and career progression." },
        { icon: GraduationCap, name: "Career Planning", desc: "Long-term career strategy and planning, including post-retirement pathways and opportunities." },
      ],
    },
    {
      title: "Player Development",
      description: "Comprehensive programs to help players reach their full potential.",
      services: [
        { icon: Dumbbell, name: "Training & Performance", desc: "Access to world-class training facilities, fitness programs, and performance analytics." },
        { icon: Brain, name: "Mentorship", desc: "Guidance from experienced professionals and former players to navigate the demands of elite football." },
        { icon: Heart, name: "Mental Coaching", desc: "Sport psychology support, mental resilience training, and wellbeing programs for peak performance." },
      ],
    },
    {
      title: "Commercial & Brand",
      description: "Maximize your commercial value and build a lasting personal brand.",
      services: [
        { icon: Megaphone, name: "Sponsorship Deals", desc: "Negotiation and management of endorsement deals with top global brands and local partners." },
        { icon: Palette, name: "Brand Management", desc: "Strategic brand development, personal branding, and public image management." },
        { icon: Smartphone, name: "Social Media Management", desc: "Professional social media strategy, content creation, and audience growth management." },
      ],
    },
    {
      title: "Legal & Financial",
      description: "Protect your interests and secure your financial future.",
      services: [
        { icon: Scale, name: "Legal Advisory", desc: "Comprehensive legal support including contract review, dispute resolution, and regulatory compliance." },
        { icon: DollarSign, name: "Financial Planning", desc: "Investment advice, wealth management, and financial planning for long-term security." },
        { icon: Calculator, name: "Tax Management", desc: "International tax planning and management to optimize financial outcomes across jurisdictions." },
      ],
    },
  ];

  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive solutions designed to support every aspect of a professional footballer's career."
        backgroundImage="https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=1920&h=600&fit=crop"
      />

      {serviceCategories.map((category, idx) => (
        <section key={category.title} className={`py-20 ${idx % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading title={category.title} subtitle={category.description} />
            <div className={`grid grid-cols-1 ${category.services.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"} gap-8`}>
              {category.services.map((service) => (
                <div key={service.name} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-1">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                    <service.icon size={28} className="text-primary group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{service.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Elevate Your Career?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Contact us today to learn how Citron Sports Management Group can help you reach your full potential.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-light transition-colors"
          >
            Get in Touch <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
