interface PageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
}

export default function PageHero({ title, subtitle, backgroundImage }: PageHeroProps) {
  return (
    <section
      className="relative bg-primary py-20 sm:py-28 overflow-hidden"
      style={
        backgroundImage
          ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
          : undefined
      }
    >
      {backgroundImage && <div className="absolute inset-0 bg-primary/80" />}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 animate-fade-in-up">
          {title}
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          {subtitle}
        </p>
        <div className="mt-6 w-20 h-1 bg-accent rounded-full mx-auto" />
      </div>
    </section>
  );
}
