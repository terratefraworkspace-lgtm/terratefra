export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById('chi-siamo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/hero-bg.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl animate-fade-in">
        <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 opacity-0 animate-slide-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          Terra Tefra
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-4 opacity-0 animate-slide-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          La cornice perfetta per ogni evento
        </p>
        <p className="text-lg md:text-xl text-white/80 mb-8 opacity-0 animate-slide-up" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
          Matrimoni, feste private e momenti indimenticabili
        </p>
        <button
          onClick={scrollToAbout}
          className="bg-[#D4AF37] text-[#2C3E50] px-8 py-3 rounded-full text-lg font-medium hover:bg-[#F4CF67] transition-all duration-300 hover:scale-105 opacity-0 animate-slide-up"
          style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
        >
          Scopri la tenuta
        </button>
      </div>
    </section>
  );
}
