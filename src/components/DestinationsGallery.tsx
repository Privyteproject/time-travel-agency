import { motion } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';

const destinations = [
  {
    id: 'paris',
    title: 'Paris, Belle Époque',
    period: '1889',
    description: 'Vivez l\'effervescence de la construction de la Tour Eiffel et l\'apogée de l\'art et de l\'élégance.',
    image: '/paris.png',
    price: 'À partir de 15 000 ₮',
  },
  {
    id: 'cretaceous',
    title: 'Ère du Crétacé',
    period: '-65 Millions d\'années',
    description: 'Explorez une nature sauvage et majestueuse, et observez les dinosaures dans leur habitat naturel.',
    image: '/cretaceous.png',
    price: 'À partir de 25 000 ₮',
  },
  {
    id: 'florence',
    title: 'Florence, Renaissance',
    period: '1504',
    description: 'Plongez au cœur de la Renaissance italienne, croisez Michel-Ange et admirez le David nouvellement sculpté.',
    image: '/florence.png',
    price: 'À partir de 12 000 ₮',
  }
];

export const DestinationsGallery = () => {
  return (
    <section id="destinations" className="py-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Nos Destinations <span className="text-brand-accent">Temporelles</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Sélectionnées par nos historiens et scientifiques, ces époques vous garantissent une expérience immersive inoubliable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative rounded-2xl overflow-hidden bg-brand-primary border border-brand-accent/10 hover:border-brand-accent/50 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                <img 
                  src={dest.image} 
                  alt={dest.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 bg-brand-primary/80 backdrop-blur-sm px-3 py-1 rounded-full border border-brand-accent/30 text-brand-accent text-sm font-semibold flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {dest.period}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                  <MapPin className="text-brand-accent w-5 h-5" />
                  {dest.title}
                </h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed h-16">
                  {dest.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-brand-accent font-semibold">{dest.price}</span>
                  <button className="text-white hover:text-brand-accent text-sm font-medium underline underline-offset-4 transition-colors">
                    Détails
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
