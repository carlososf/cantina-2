import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Clock, Heart, Leaf, Award } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: Clock,
      title: 'Tradição',
      description: 'Mais de 35 anos de história e receitas de família'
    },
    {
      icon: Heart,
      title: 'Amor',
      description: 'Cada prato preparado com dedicação e carinho'
    },
    {
      icon: Leaf,
      title: 'Ingredientes',
      description: 'Produtos frescos e selecionados diariamente'
    },
    {
      icon: Award,
      title: 'Qualidade',
      description: 'Padrão de excelência reconhecido'
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-[#F5F0E8]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                alt="Chef preparando massa artesanal"
                className="w-full h-[500px] object-cover"
              />
              {/* Decorative frame */}
              <div className="absolute inset-4 border-2 border-white/30 rounded-xl pointer-events-none" />
            </div>
            
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block"
            >
              <p className="font-serif text-2xl text-[#1F5E3B] italic mb-2">
                "A cozinha é a alma da casa"
              </p>
              <p className="text-sm text-gray-600">
                — Nonna Maria, fundadora
              </p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-[#1F5E3B] font-medium text-sm tracking-wider uppercase">
              Nossa História
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mt-3 mb-6">
              Uma História de <span className="italic text-[#1F5E3B]">Família</span>
            </h2>
            
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                A Cantina Famiglia nasceu do sonho da Nonna Maria, que em 1985 trouxe 
                consigo as receitas de sua mãe, vindas diretamente da Toscana. O que 
                começou como uma pequena cozinha de bairro hoje é referência em 
                culinária italiana autêntica.
              </p>
              <p>
                Nossa filosofia é simples: ingredientes frescos, preparo artesanal 
                e muito amor. Cada massa é feita à mão, cada molho cozido com 
                paciência, cada prato servido como se fosse para nossa própria família.
              </p>
              <p>
                Mantemos viva a tradição das cantinas italianas clássicas, onde o 
                vinho é generoso, a conversa é animada e a comida é celebrada.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="p-2 bg-[#1F5E3B]/10 rounded-lg">
                    <feature.icon className="w-5 h-5 text-[#1F5E3B]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{feature.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
