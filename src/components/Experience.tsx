import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Wine, Music, Calendar } from 'lucide-react';

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    {
      icon: Users,
      title: 'Ambiente Familiar',
      description: 'Espaço acolhedor perfeito para reunir a família e amigos'
    },
    {
      icon: Wine,
      title: 'Adega Curada',
      description: 'Seleção especial de vinhos italianos para harmonizar'
    },
    {
      icon: Music,
      title: 'Música ao Vivo',
      description: 'Sextas e sábados com música italiana tradicional'
    },
    {
      icon: Calendar,
      title: 'Eventos Especiais',
      description: 'Celebre aniversários e ocasiões especiais conosco'
    }
  ];

  return (
    <section id="experiencia" className="relative py-24 overflow-hidden" ref={ref}>
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-[#1F5E3B]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#F5F0E8]/80 font-medium text-sm tracking-wider uppercase">
              A Experiência
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white mt-3 mb-6">
              Mais que uma <span className="italic">Refeição</span>
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Nossa cantina foi projetada para transportar você para as tradicionais 
              trattorias italianas. Com decoração rústica e elegante, iluminação 
              quente e uma atmosfera acolhedora, cada detalhe foi pensado para 
              criar momentos inesquecíveis.
            </p>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                    <item.icon className="w-6 h-6 text-[#F5F0E8]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-white/70">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10"
            >
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#1F5E3B] px-8 py-4 rounded-full text-base font-medium hover:bg-[#F5F0E8] transition-all duration-300 hover:scale-105"
              >
                Reserve sua Mesa
              </a>
            </motion.div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80"
                    alt="Interior da cantina"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=400&q=80"
                    alt="Detalhes da decoração"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80"
                    alt="Mesa posta"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&q=80"
                    alt="Adega"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 border-2 border-white/20 rounded-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
