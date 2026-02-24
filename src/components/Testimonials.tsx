import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Ana Carolina',
      role: 'Cliente frequente',
      content: 'Experiência incrível, parecia que eu estava na Itália! A lasanha é simplesmente divina e o atendimento faz a gente se sentir em casa. Já virou nosso lugar favorito para comemorações em família.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
    },
    {
      id: 2,
      name: 'Roberto Silva',
      role: 'Foodie e crítico',
      content: 'Como italiano que sou, posso dizer que a Cantina Famiglia é autêntica. A massa é feita na hora, o molho tem aquele sabor de verdade. O vinho Chianti é perfeito para acompanhar.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
    },
    {
      id: 3,
      name: 'Mariana Costa',
      role: 'Casal - Aniversário',
      content: 'Reservei para comemorar nosso aniversário de casamento e foi perfeito. A decoração, a comida, o vinho... tudo impecável. O chef ainda preparou uma sobremesa especial para nós!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80'
    },
    {
      id: 4,
      name: 'Pedro Henrique',
      role: 'Empresário',
      content: 'Levo meus clientes aqui para almoços de negócios e sempre impressiono. O ambiente é sofisticado sem ser intimidador, e a comida é consistentemente excelente. Recomendo demais!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="depoimentos" className="py-24 bg-[#F5F0E8]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#1F5E3B] font-medium text-sm tracking-wider uppercase">
            Depoimentos
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mt-3 mb-4">
            O que dizem nossos <span className="italic text-[#1F5E3B]">Clientes</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Histórias reais de quem já viveu a experiência da verdadeira culinária italiana
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Quote Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2">
            <Quote className="w-16 h-16 text-[#1F5E3B]/10" />
          </div>

          {/* Testimonial Card */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#1F5E3B]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6 justify-center">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#1F5E3B] text-[#1F5E3B]" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-xl md:text-2xl text-gray-700 text-center leading-relaxed mb-8 font-light italic">
                  "{testimonials[currentIndex].content}"
                </p>

                {/* Author */}
                <div className="flex items-center justify-center gap-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#1F5E3B]/20"
                  />
                  <div className="text-center">
                    <h4 className="font-medium text-gray-900">{testimonials[currentIndex].name}</h4>
                    <p className="text-sm text-gray-500">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full border border-gray-200 hover:border-[#1F5E3B] hover:bg-[#1F5E3B] hover:text-white transition-all duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-[#1F5E3B] w-6'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full border border-gray-200 hover:border-[#1F5E3B] hover:bg-[#1F5E3B] hover:text-white transition-all duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
