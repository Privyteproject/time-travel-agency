import { motion } from 'framer-motion';

export const HeroSection = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-primary/60 z-10" />
        <img 
          src="/hero_background.png" 
          alt="Time Vortex" 
          className="w-full h-full object-cover object-center scale-105 animate-[pulse_10s_ease-in-out_infinite_alternate]"
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Explorez l'Histoire, <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-yellow-200">Réinventée</span>
          </h1>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-light"
        >
          L'Agence TimeTravel vous offre l'opportunité unique de visiter les époques les plus marquantes de notre univers. Réservez votre saut temporel dès aujourd'hui.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a 
            href="#destinations"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-brand-primary bg-brand-accent rounded-full hover:bg-brand-accent-hover hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            Découvrir nos Destinations
          </a>
        </motion.div>
      </div>
    </div>
  );
};
