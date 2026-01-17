export default function About() {
  return (
    <div className="min-h-screen">
      <div
        className="relative h-96 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1556704/pexels-photo-1556704.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative z-10 font-serif text-5xl md:text-6xl text-white">
          Chi siamo
        </h1>
      </div>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="space-y-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              Terra Tefra nasce dalla passione per l'ospitalità e il desiderio di creare luoghi memorabili.
              La tenuta si estende su ampi spazi verdi, eleganti sale interne e ambienti perfetti per ogni tipo di evento.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Situata nel cuore di Conca della Campania, Terra Tefra rappresenta un punto di riferimento per chi cerca
              l'eccellenza nell'organizzazione di eventi. La nostra filosofia si basa su tre pilastri fondamentali:
              eleganza, attenzione ai dettagli e un servizio personalizzato che rende ogni evento unico.
            </p>

            <div className="grid md:grid-cols-2 gap-8 py-8">
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="font-serif text-2xl text-[#2C3E50] mb-4">La nostra missione</h3>
                <p className="text-gray-700 leading-relaxed">
                  Creare esperienze indimenticabili per i nostri ospiti, trasformando ogni evento in un momento
                  speciale che resterà nel cuore di chi lo vive.
                </p>
              </div>
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="font-serif text-2xl text-[#2C3E50] mb-4">I nostri valori</h3>
                <p className="text-gray-700 leading-relaxed">
                  Eccellenza, autenticità e dedizione. Ogni dettaglio è curato con passione per garantire
                  un'esperienza impeccabile in ogni occasione.
                </p>
              </div>
            </div>

            <div className="pt-8">
              <h2 className="font-serif text-3xl text-[#2C3E50] mb-6">Gli spazi</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Terra Tefra offre una varietà di spazi versatili che possono essere personalizzati in base alle
                esigenze di ogni evento:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3 mt-1">•</span>
                  <span><strong>Giardini esterni:</strong> Ampi spazi verdi perfetti per cerimonie all'aperto e ricevimenti estivi</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3 mt-1">•</span>
                  <span><strong>Sale interne:</strong> Eleganti ambienti climatizzati con capacità fino a 200 persone</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3 mt-1">•</span>
                  <span><strong>Spazi riservati:</strong> Aree dedicate per momenti intimi e foto ricordo</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3 mt-1">•</span>
                  <span><strong>Parcheggio:</strong> Ampia area parcheggio per garantire comodità a tutti gli ospiti</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <h2 className="font-serif text-3xl text-[#2C3E50] mb-6">Servizi</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Oltre agli spazi, offriamo una gamma completa di servizi per rendere il vostro evento perfetto:
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-[#2C3E50] mb-2">Catering</h4>
                  <p className="text-gray-600 text-sm">Menu personalizzati con prodotti locali di qualità</p>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-[#2C3E50] mb-2">Allestimenti</h4>
                  <p className="text-gray-600 text-sm">Decorazioni eleganti su misura per ogni tema</p>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-[#2C3E50] mb-2">Coordinamento</h4>
                  <p className="text-gray-600 text-sm">Staff dedicato per la gestione completa dell'evento</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
