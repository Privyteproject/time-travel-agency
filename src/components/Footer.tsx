import { Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-primary border-t border-brand-accent/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Clock className="h-6 w-6 text-brand-accent" />
            <span className="text-xl font-bold text-white tracking-wider">TimeTravel</span>
          </div>
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} TimeTravel Agency. Tous droits réservés. (Projet M1/M2 IA)
          </div>
          <div className="flex gap-4 text-sm text-gray-400">
            <a href="#" className="hover:text-brand-accent transition-colors">Politique Temporelle</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
