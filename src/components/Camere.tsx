import { Bed, Phone } from 'lucide-react';

export default function Camere() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#2C3E50] to-[#1a2832] text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#D4AF37]/20 rounded-full mb-8">
            <Bed className="w-10 h-10 text-[#D4AF37]" />
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl mb-6">
            Camere Disponibili
          </h2>
          
          <p className="text-xl md:text-2xl text-white/90 mb-4 leading-relaxed">
            Oltre ai nostri spazi per eventi, offriamo anche camere confortevoli per il pernottamento
          </p>
          
          <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Soggiorna nella nostra tenuta e goditi un'esperienza completa in un ambiente raffinato e accogliente.
            Le nostre camere sono ideali per ospiti di eventi o per chi desidera trascorrere qualche giorno di relax.
          </p>

          <a
            href="tel:3508952977"
            className="inline-flex items-center gap-3 bg-[#D4AF37] text-[#2C3E50] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#F4CF67] transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            <Phone size={24} />
            <span>Chiama per prenotare una camera</span>
          </a>
          
          <p className="mt-4 text-white/60 text-sm">
            350 895 2977
          </p>
        </div>
      </div>
    </section>
  );
}
