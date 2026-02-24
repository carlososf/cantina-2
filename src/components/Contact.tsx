import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'Rua dos Italianos, 123 - Bairro Jardins\nSão Paulo - SP, 01415-000'
    },
    {
      icon: Phone,
      title: 'Telefone',
      content: '(11) 99999-9999\n(11) 3333-3333'
    },
    {
      icon: Clock,
      title: 'Horário de Funcionamento',
      content: 'Terça a Domingo: 12h às 23h\nSegunda: Fechado'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'contato@cantinafamiglia.com.br\nreservas@cantinafamiglia.com.br'
    }
  ];

  return (
    <section id="contato" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#1F5E3B] font-medium text-sm tracking-wider uppercase">
            Contato
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mt-3 mb-4">
            Reserve sua <span className="italic text-[#1F5E3B]">Mesa</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Venha viver a verdadeira experiência italiana. Estamos ansiosos para receber você!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="p-6 bg-[#F5F0E8] rounded-2xl"
                >
                  <div className="p-3 bg-[#1F5E3B] rounded-xl w-fit mb-4">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-medium text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 whitespace-pre-line">{item.content}</p>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8 flex items-center gap-4"
            >
              <span className="text-gray-600">Siga-nos:</span>
              <a
                href="#"
                className="p-3 bg-[#1F5E3B] text-white rounded-full hover:bg-[#16452a] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-[#1F5E3B] text-white rounded-full hover:bg-[#16452a] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </motion.div>
          </motion.div>

          {/* Map & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-80 bg-gray-100 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975877261577!2d-46.65868268447559!3d-23.56134638468286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1635959567400!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Cantina"
              />
            </div>

            {/* CTA Card */}
            <div className="bg-[#1F5E3B] rounded-2xl p-8 text-center">
              <h3 className="font-serif text-2xl text-white mb-3">
                Faça sua Reserva
              </h3>
              <p className="text-white/80 mb-6">
                Reserve sua mesa pelo WhatsApp e garanta a melhor experiência
              </p>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#1F5E3B] px-8 py-4 rounded-full text-base font-medium hover:bg-[#F5F0E8] transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Reservar pelo WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
