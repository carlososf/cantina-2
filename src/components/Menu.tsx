import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

interface Dish {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

interface Category {
  id: string;
  name: string;
  dishes: Dish[];
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState('massas');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories: Category[] = [
    {
      id: 'massas',
      name: 'Massas Artesanais',
      dishes: [
        {
          id: 1,
          name: 'Fettuccine Alfredo',
          description: 'Massa fresca ao molho branco cremoso com parmesão e manteiga',
          price: 'R$ 58',
          image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80',
          tag: 'Mais Pedido'
        },
        {
          id: 2,
          name: 'Lasanha Bolonhesa',
          description: 'Camadas de massa, ragù de carne, molho bechamel e queijos',
          price: 'R$ 65',
          image: 'https://images.unsplash.com/photo-1629115913089-75ee6f731804?w=800&q=80'
        },
        {
          id: 3,
          name: 'Ravioli de Ricota',
          description: 'Recheio de ricota fresca com espinafre ao molho de manteiga e sálvia',
          price: 'R$ 62',
          image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&q=80'
        },
        {
          id: 4,
          name: 'Spaghetti alla Carbonara',
          description: 'Massa tradicional com ovos, queijo pecorino, pancetta e pimenta',
          price: 'R$ 55',
          image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80'
        }
      ]
    },
    {
      id: 'pizzas',
      name: 'Pizzas Italianas',
      dishes: [
        {
          id: 5,
          name: 'Pizza Margherita',
          description: 'Molho de tomate, mussarela de búfala, manjericão fresco e azeite',
          price: 'R$ 52',
          image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80',
          tag: 'Clássica'
        },
        {
          id: 6,
          name: 'Pizza Quattro Formaggi',
          description: 'Mistura de quatro queijos: mussarela, gorgonzola, parmesão e provolone',
          price: 'R$ 68',
          image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80'
        },
        {
          id: 7,
          name: 'Pizza Diavola',
          description: 'Molho de tomate, mussarela, pepperoni picante e pimenta',
          price: 'R$ 64',
          image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80'
        },
        {
          id: 8,
          name: 'Pizza Prosciutto',
          description: 'Molho de tomate, mussarela, presunto parma e rúcula',
          price: 'R$ 72',
          image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80'
        }
      ]
    },
    {
      id: 'vinhos',
      name: 'Carta de Vinhos',
      dishes: [
        {
          id: 9,
          name: 'Chianti Classico',
          description: 'Toscana, Itália - Corpo médio, taninos suaves, notas de cereja',
          price: 'R$ 120',
          image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80',
          tag: 'Recomendado'
        },
        {
          id: 10,
          name: 'Barolo',
          description: 'Piemonte, Itália - Corpo encorpado, taninos marcantes',
          price: 'R$ 280',
          image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=80'
        },
        {
          id: 11,
          name: 'Prosecco Brut',
          description: 'Veneto, Itália - Espumante seco, refrescante e elegante',
          price: 'R$ 95',
          image: 'https://images.unsplash.com/photo-1628154130006-2581699f4d1a?w=800&q=80'
        },
        {
          id: 12,
          name: 'Pinot Grigio',
          description: 'Alto Adige, Itália - Branco leve, cítrico e mineral',
          price: 'R$ 110',
          image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=600&q=80'
        }
      ]
    }
  ];

  const currentCategory = categories.find(cat => cat.id === activeCategory);

  return (
    <section id="cardapio" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#1F5E3B] font-medium text-sm tracking-wider uppercase">
            Nosso Cardápio
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mt-3 mb-4">
            Sabores da <span className="italic text-[#1F5E3B]">Itália</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Cada prato é preparado com ingredientes selecionados e técnicas tradicionais 
            que preservam a autenticidade da cozinha italiana
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-[#1F5E3B] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Dishes Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {currentCategory?.dishes.map((dish, index) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group flex gap-6 p-4 rounded-2xl hover:bg-gray-50 transition-colors"
              >
                {/* Image */}
                <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {dish.tag && (
                    <span className="absolute top-2 left-2 bg-[#1F5E3B] text-white text-xs px-2 py-1 rounded-full">
                      {dish.tag}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl text-gray-900 mb-2 group-hover:text-[#1F5E3B] transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-serif text-xl text-[#1F5E3B] font-semibold">
                      {dish.price}
                    </span>
                    <button className="text-sm text-gray-500 hover:text-[#1F5E3B] transition-colors">
                      + Adicionar
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1F5E3B] text-white px-8 py-4 rounded-full text-base font-medium hover:bg-[#16452a] transition-all duration-300 hover:scale-105"
          >
            Ver Cardápio Completo
          </a>
        </motion.div>
      </div>
    </section>
  );
}
