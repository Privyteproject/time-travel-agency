import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DestinationsGallery } from './components/DestinationsGallery';
import { ChatbotWidget } from './components/ChatbotWidget';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-primary font-sans">
      <Navbar />
      <HeroSection />
      <DestinationsGallery />
      <ChatbotWidget />
      <Footer />
    </div>
  );
}

export default App;
