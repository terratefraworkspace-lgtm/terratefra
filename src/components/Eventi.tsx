import { Heart, Sparkles, Briefcase } from 'lucide-react';

export default function Eventi() {
  const events = [
    {
      icon: Heart,
      title: 'Matrimoni',
      description: 'Celebra il giorno più importante della tua vita in un ambiente elegante e romantico, circondato dalla bellezza della natura.',
    },
    {
      icon: Sparkles,
      title: 'Feste Private',
      description: 'Compleanni, anniversari e celebrazioni speciali meritano una cornice unica. Terra Tefra è il luogo perfetto per ogni occasione.',
    },
    {
      icon: Briefcase,
      title: 'Eventi Aziendali',
      description: 'Meeting, presentazioni e team building in un contesto professionale ma accogliente, ideale per eventi corporate di successo.',
    },
  ];

  return (
    <section id="eventi" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#2C3E50] text-center mb-16">
          Eventi a Terra Tefra
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#D4AF37]/20 transition-colors">
                  <Icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="font-serif text-2xl text-[#2C3E50] mb-4">
                  {event.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {event.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
