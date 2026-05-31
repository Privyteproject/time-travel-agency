import { Clock } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 bg-brand-primary/80 backdrop-blur-md border-b border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <Clock className="h-8 w-8 text-brand-accent" />
            <span className="text-2xl font-bold text-white tracking-wider">TimeTravel</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="text-white hover:text-brand-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">Accueil</a>
              <a href="#destinations" className="text-gray-300 hover:text-brand-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">Destinations</a>
              <button className="bg-brand-accent/10 border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-primary px-4 py-2 rounded-full text-sm font-medium transition-all duration-300">
                Réserver
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
