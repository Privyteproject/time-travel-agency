import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles } from 'lucide-react';
import { Mistral } from '@mistralai/mistralai';

const mistral = new Mistral({
  apiKey: import.meta.env.VITE_MISTRAL_API_KEY || '',
});

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  isOptions?: boolean;
  options?: string[];
};

const QUIZ_QUESTIONS = [
  {
    question: "Quel type d'expérience recherchez-vous ?",
    options: ["Culturelle et artistique", "Aventure et nature", "Élégance et raffinement"]
  },
  {
    question: "Votre période préférée ?",
    options: ["Histoire moderne (XIXe-XXe siècle)", "Temps anciens et origines", "Renaissance et classicisme"]
  },
  {
    question: "Vous préférez :",
    options: ["L'effervescence urbaine", "La nature sauvage", "L'art et l'architecture"]
  },
  {
    question: "Votre activité idéale :",
    options: ["Visiter des monuments", "Observer la faune", "Explorer des musées"]
  }
];

export const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Quiz State
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          sender: 'bot',
          text: "Bonjour ! Je suis l'assistant temporel de TimeTravel Agency. Je peux répondre à vos questions sur nos destinations (Paris 1889, Crétacé, Florence 1504) ou vous aider à trouver votre voyage idéal grâce à notre Quiz personnalisé."
        },
        {
          id: 'welcome-options',
          sender: 'bot',
          text: "Que souhaitez-vous faire ?",
          isOptions: true,
          options: ["Faire le Quiz personnalisé", "Poser une question"]
        }
      ]);
    }
  }, [isOpen]);

  const askMistral = async (prompt: string, context: string = '') => {
    setIsLoading(true);
    try {
      const response = await mistral.chat.complete({
        model: 'mistral-small-latest',
        messages: [
          {
            role: 'system',
            content: `Tu es l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe. Ton ton est professionnel, chaleureux, passionné d'histoire et toujours enthousiaste. Tu es un expert en voyages temporels. Nos 3 destinations actuelles sont : Paris 1889 (Belle Époque, Tour Eiffel), Crétacé -65M (Dinosaures, nature préhistorique), et Florence 1504 (Renaissance, Michel-Ange). Réponds de manière concise et immersive. ${context}`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
      });
      const content = response.choices?.[0]?.message?.content;
      return (typeof content === 'string' ? content : "Désolé, format inattendu...") || "Désolé, je subis une petite perturbation...";
    } catch (error) {
      console.error("Mistral API Error:", error);
      return "Désolé, il semble que la connexion avec le continuum espace-temps soit interrompue. Veuillez vérifier la configuration de l'API.";
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptionClick = async (option: string) => {
    // Add user message
    const newMsg: Message = { id: Date.now().toString(), sender: 'user', text: option };
    setMessages(prev => [...prev.filter(m => !m.isOptions), newMsg]);

    if (option === "Faire le Quiz personnalisé") {
      setIsQuizMode(true);
      setQuizStep(0);
      setQuizAnswers([]);
      setTimeout(() => {
        askQuizQuestion(0);
      }, 500);
      return;
    }

    if (option === "Poser une question") {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'bot',
        text: "Posez-moi vos questions sur les voyages temporels, nos destinations ou nos tarifs !"
      }]);
      return;
    }

    if (isQuizMode) {
      const newAnswers = [...quizAnswers, option];
      setQuizAnswers(newAnswers);
      const nextStep = quizStep + 1;
      
      if (nextStep < QUIZ_QUESTIONS.length) {
        setQuizStep(nextStep);
        setTimeout(() => {
          askQuizQuestion(nextStep);
        }, 500);
      } else {
        // Quiz finished
        setIsQuizMode(false);
        const recommendationPrompt = `L'utilisateur a répondu à un quiz pour choisir une destination temporelle avec ces réponses :\n1. Expérience: ${newAnswers[0]}\n2. Période: ${newAnswers[1]}\n3. Préférence: ${newAnswers[2]}\n4. Activité: ${newAnswers[3]}\n\nEn te basant sur ces réponses, choisis la destination la plus adaptée parmi (Paris 1889, Crétacé, Florence 1504) et génère une explication personnalisée, chaleureuse et vendeuse d'environ 4 phrases pour annoncer cette recommandation.`;
        
        const responseText = await askMistral(recommendationPrompt);
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          sender: 'bot',
          text: responseText
        }]);
      }
      return;
    }
  };

  const askQuizQuestion = (step: number) => {
    const q = QUIZ_QUESTIONS[step];
    setMessages(prev => [
      ...prev,
      { id: Date.now().toString() + 'q', sender: 'bot', text: q.question },
      { id: Date.now().toString() + 'o', sender: 'bot', text: '', isOptions: true, options: q.options }
    ]);
  };

  const handleSend = async () => {
    if (!input.trim() || isQuizMode || isLoading) return;
    
    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev.filter(m => !m.isOptions), { id: Date.now().toString(), sender: 'user', text: userText }]);
    
    const responseText = await askMistral(userText);
    
    setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'bot', text: responseText }]);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-brand-accent text-brand-primary shadow-[0_0_15px_rgba(212,175,55,0.5)] hover:scale-110 transition-transform z-50 ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[32rem] bg-brand-primary border border-brand-accent/20 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-brand-secondary p-4 border-b border-brand-accent/20 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center">
                <Bot size={20} className="text-brand-primary" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Assistant Chronos</h3>
                <p className="text-brand-accent text-xs flex items-center gap-1">
                  <Sparkles size={10} /> Intelligence Artificielle
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                  msg.sender === 'user' 
                    ? 'bg-brand-accent text-brand-primary rounded-tr-none font-medium' 
                    : 'bg-brand-secondary text-gray-200 rounded-tl-none border border-white/5'
                }`}>
                  {msg.text && <p className="leading-relaxed">{msg.text}</p>}
                  
                  {msg.isOptions && msg.options && (
                    <div className="flex flex-col gap-2 mt-2">
                      {msg.options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleOptionClick(opt)}
                          className="text-left px-3 py-2 text-sm bg-brand-primary/50 border border-brand-accent/30 rounded-lg hover:bg-brand-accent hover:text-brand-primary transition-colors text-brand-accent"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-brand-secondary text-gray-400 rounded-2xl rounded-tl-none p-3 border border-white/5">
                  <span className="animate-pulse">Calcul temporel en cours...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-brand-secondary border-t border-brand-accent/20">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isQuizMode ? "Répondez via les boutons..." : "Posez-moi vos questions..."}
                disabled={isQuizMode || isLoading}
                className="flex-1 bg-brand-primary text-white text-sm rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-brand-accent transition-colors disabled:opacity-50"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isQuizMode || isLoading}
                className="bg-brand-accent text-brand-primary p-3 rounded-xl hover:bg-brand-accent-hover transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
