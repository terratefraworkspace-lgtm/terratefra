import { Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    // Crea link mailto con soggetto e corpo
    const subject = encodeURIComponent(`Richiesta da ${name}`);
    const body = encodeURIComponent(`Messaggio da: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:terratefra.workspace@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen">
      <div
        className="relative h-96 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/contact-hero.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative z-10 font-serif text-5xl md:text-6xl text-white">
          Contattaci
        </h1>
      </div>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <p className="text-lg text-gray-700 text-center mb-16 max-w-2xl mx-auto">
            Siamo a disposizione per informazioni e prenotazioni. Contattaci direttamente o vieni a trovarci.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl text-[#2C3E50] mb-8">
                Informazioni di contatto
              </h2>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#D4AF37]" size={20} />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-[#2C3E50] mb-1">Telefono</h3>
                    <a href="tel:3508952977" className="text-gray-700 hover:text-[#D4AF37] transition-colors">
                      350 895 2977
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#D4AF37]" size={20} />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-[#2C3E50] mb-1">Email</h3>
                    <a href="mailto:terratefra.workspace@gmail.com" className="text-gray-700 hover:text-[#D4AF37] transition-colors break-all">
                      terratefra.workspace@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#D4AF37]" size={20} />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-[#2C3E50] mb-1">Indirizzo</h3>
                    <p className="text-gray-700">
                      Via Patierno Calce, 7<br />
                      81044 Conca della Campania CE, Italia
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-lg overflow-hidden shadow-lg h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3012.7!2d14.0486!3d41.3305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE5JzQ5LjgiTiAxNMKwMDInNTUuMCJF!5e0!3m2!1sit!2sit!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-[#2C3E50] mb-8">
                Inviaci un messaggio
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[#2C3E50] font-medium mb-2">
                    Nome *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all"
                    placeholder="Il tuo nome"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-[#2C3E50] font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all"
                    placeholder="la.tua@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-[#2C3E50] font-medium mb-2">
                    Messaggio *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all resize-none"
                    placeholder="Il tuo messaggio..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4AF37] text-[#2C3E50] py-3 rounded-lg font-medium hover:bg-[#F4CF67] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Invia Messaggio
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
