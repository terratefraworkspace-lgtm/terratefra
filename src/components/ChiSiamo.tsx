export default function ChiSiamo() {
  return (
    <section id="chi-siamo" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-serif text-4xl md:text-5xl text-[#2C3E50]">
              Chi siamo
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Terra Tefra è una splendida tenuta immersa nel cuore di Conca della Campania.
              Offriamo uno spazio elegante e versatile per ogni tipo di evento, dal matrimonio
              alla festa privata, in un ambiente raffinato e naturale.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              La nostra tenuta si distingue per la cura dei dettagli, l'attenzione al cliente
              e la bellezza del paesaggio circostante, creando l'atmosfera perfetta per rendere
              ogni evento davvero speciale.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-64 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/images/chi-siamo-1.jpg"
                alt="Terra Tefra esterno"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="h-64 rounded-lg overflow-hidden shadow-lg mt-8">
              <img
                src="/images/chi-siamo-2.jpg"
                alt="Terra Tefra giardino"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="h-64 rounded-lg overflow-hidden shadow-lg -mt-8">
              <img
                src="/images/chi-siamo-3.jpg"
                alt="Terra Tefra interno"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="h-64 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/images/chi-siamo-4.jpg"
                alt="Terra Tefra dettaglio"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
