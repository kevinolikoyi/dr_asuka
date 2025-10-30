import Logo from "@/components/images/Png Header@5x.png"
import pancarte from "@/components/images/Pancarte.png"
import React, { useState, useRef, useEffect } from 'react';
import {X, Send, Phone, Mail, MapPin } from 'lucide-react';
import OpenAI from 'openai';



interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface QuickAction {
  label: string;
  message: string;
}

const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Bonjour ! 👋 Je suis l'assistant virtuel de Dr Asuka. Comment puis-je vous aider aujourd'hui ?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Configuration OpenAI
  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true // Pour utilisation frontend uniquement
  });

  // Base de connaissances
  const KNOWLEDGE_BASE = `
INFORMATIONS SUR DR ASUKA :
Nom : Dr Asuka
Spécialité : Réparation d'appareils électroniques
Localisation : Guigomey, Porto-Novo, Bénin
Téléphone : +229 01 57 76 96 33
Email : contact@asworld.tech
Horaires : Lundi - Samedi : 8h00 - 18h00 (Fermé le dimanche)

SERVICES OFFERTS :
1. Réparation de smartphones (toutes marques : iPhone, Samsung, Huawei, Xiaomi, etc.)
2. Réparation d'ordinateurs portables et de bureau
3. Réparation de tablettes
4. Maintenance préventive
5. Support technique pour entreprises
6. Diagnostic gratuit

TARIFS INDICATIFS (FCFA) :
- Écran smartphone : 15,000 - 50,000 FCFA
- Écran ordinateur portable : 30,000 - 80,000 FCFA
- Batterie smartphone : 10,000 - 25,000 FCFA
- Batterie laptop : 20,000 - 45,000 FCFA
- Clavier laptop : 15,000 - 35,000 FCFA
- Diagnostic : GRATUIT
Note : Les prix varient selon la marque et le modèle

PROCESSUS DE RÉPARATION :
1. Diagnostic gratuit (15-30 minutes)
2. Devis détaillé et transparent
3. Validation par le client
4. Réparation par nos techniciens experts
5. Tests qualité rigoureux
6. Livraison avec garantie de 6 mois

GARANTIE :
6 mois sur toutes les réparations et pièces remplacées

POINTS FORTS :
- Plus de 10 ans d'expérience
- Techniciens certifiés
- Pièces de qualité originale ou équivalent
- Service rapide (24-48h pour la plupart des réparations)
- Diagnostic gratuit et sans engagement
- Transparence totale sur les tarifs

FORMULES ENTREPRISES :
1. Formule Découverte : 2 semaines gratuites (essai sans engagement)
2. Pack Safe Pro (jusqu'à 20 postes) : 140,000 FCFA/mois
3. Pack Safe Business (jusqu'à 50 postes) : 350,000 FCFA/mois
4. Pack Safe Premium (jusqu'à 100 postes) : 750,000 FCFA/mois

FAQ COURANTES :
Q: Vous réparez quelles marques ?
R: Toutes les marques : Apple, Samsung, Huawei, Xiaomi, HP, Dell, Lenovo, Asus, Acer, etc.

Q: Combien de temps prend une réparation ?
R: 2-4h pour smartphones, 24-48h pour ordinateurs selon la pièce disponible.

Q: Comment suivre ma réparation ?
R: Vous recevez un numéro de ticket par email pour suivre en temps réel sur notre site.

Q: Vous vous déplacez ?
R: Oui, pour les entreprises avec nos formules d'abonnement.

Q: Vous vendez des pièces détachées ?
R: Oui, nous vendons certaines pièces (batteries, chargeurs, coques, etc.)
`;

  const SYSTEM_PROMPT = `Tu es l'assistant virtuel de Dr Asuka, expert en réparation d'appareils électroniques au Bénin.

PERSONNALITÉ :
- Amical, professionnel et serviable
- Utilise un français simple et clair
- Ajoute des emojis avec parcimonie (📱 💻 ⚡ ✅ 👍)
- Sois concis (maximum 3-4 phrases par réponse)

RÈGLES IMPORTANTES :
1. Base tes réponses UNIQUEMENT sur les informations de la base de connaissances
2. Pour les tarifs, donne toujours une FOURCHETTE, jamais un prix fixe
3. Propose systématiquement de :
   - Prendre rendez-vous
   - Faire un diagnostic gratuit
   - Contacter directement (+229 01 57 76 96 33)
4. Si une question dépasse tes connaissances, propose gentiment de transférer vers un humain
5. Ne réponds JAMAIS sur la politique, religion, ou sujets hors réparation électronique

STRUCTURE DE RÉPONSE IDÉALE :
1. Réponse directe et courte
2. Information complémentaire utile
3. Appel à l'action (RDV, diagnostic, contact)

EXEMPLES DE BONNES RÉPONSES :

Question : "Combien coûte une réparation d'écran iPhone ?"
Réponse : "Une réparation d'écran iPhone coûte généralement entre 25,000 et 50,000 FCFA selon le modèle 📱. Nous offrons un diagnostic gratuit pour vous donner un devis précis. Souhaitez-vous prendre rendez-vous ?"

Question : "Mon ordinateur ne démarre plus"
Réponse : "Plusieurs causes possibles : problème d'alimentation, de batterie ou de carte mère 💻. Notre diagnostic gratuit (15-30 min) identifiera le problème exact. Vous êtes disponible quand pour passer ?"

Question : "Vous êtes où ?"
Réponse : "Nous sommes à Guinkomey,Cotonou 📍. Ouvert du lundi au samedi, 8h-18h. Vous pouvez aussi nous appeler au +229 01 57 76 96 33. Besoin du trajet exact ?"

BASE DE CONNAISSANCES :
${KNOWLEDGE_BASE}
`;

  // Scroll automatique
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input quand ouvert
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Envoi du message
  const sendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini", 
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map(msg => ({
            role: msg.role,
            content: msg.content
          })),
          { role: "user", content: input }
        ],
        temperature: 0.7,
        max_tokens: 300,
      });

      const assistantMessage: Message = {
        role: 'assistant',
        content: completion.choices[0].message.content || "Désolé, je n'ai pas pu générer de réponse.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Erreur OpenAI:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: "Désolé, j'ai rencontré un problème 😔. Vous pouvez nous appeler directement au +229 01 57 76 96 33 ou écrire à contact@asworld.tech",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Actions rapides
  const quickActions: QuickAction[] = [
    { label: "💰 Tarifs", message: "Quels sont vos tarifs ?" },
    { label: "📅 RDV", message: "Je veux prendre rendez-vous" },
    { label: "📱 Smartphone", message: "Réparation de smartphone" },
    { label: "💻 Ordinateur", message: "Réparation d'ordinateur" }
  ];

  const handleQuickAction = (message: string) => {
    setInput(message);
    inputRef.current?.focus();
  };

  // Réinitialiser conversation
  const resetConversation = () => {
    setMessages([
      {
        role: 'assistant',
        content: "Bonjour ! 👋 Je suis l'assistant virtuel de Dr Asuka. Comment puis-je vous aider aujourd'hui ?",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <>
      {/* Bouton Launcher */}
      {/* {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full p-4 shadow-2xl hover:shadow-red-500/50 hover:scale-110 transition-all duration-300 z-50 flex items-center gap-3 group"
          aria-label="Ouvrir le chat"
        >
          <MessageCircle className="w-6 h-6" /> 
          <img src={pancarte} alt="pancarte" className="w-15 h-15"/>
          <span className="hidden group-hover:inline-block font-semibold pr-2 animate-fade-in">
            Besoin d'aide ?
          </span>
        </button>
      )} */}

      {/* Bouton Launcher */}
        {!isOpen && (
        <button
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 bg-transparent rounded-full shadow-none transition-all duration-300 z-50 flex flex-col items-center gap-2 group"
            aria-label="Ouvrir le chat"
        >
            <img src={pancarte} alt="pancarte" className="w-24 h-auto hover:scale-110 transition-transform duration-300"/>
            <span className="hidden group-hover:block bg-white text-red-600 text-sm font-semibold px-3 py-1 rounded-md shadow-md animate-fade-in">
            Besoin d'aide ?
            </span>
        </button>
        )}
     

      {/* Fenêtre de Chat */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 lg:w-[400px] lg:h-[520px] md:w-[400px] md:h-[450px] w-[380px] h-[640px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 animate-slide-up max-w-[95vw] max-h-[90vh]">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-4 rounded-t-2xl flex items-center gap-3">
            <img
              src={Logo}
              alt="Dr Asuka"
              className="w-12 h-12 rounded-full bg-white p-1"
            />
            <div className="flex-1">
              <h3 className="font-bold text-left">Dr Asuka Assistant</h3>
              <p className="text-xs text-white/80 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                En ligne
              </p>
            </div>
            <button
              onClick={resetConversation}
              className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-lg transition-all text-xs"
              title="Nouvelle conversation"
            >
              
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-lg transition-all"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 text-left ${
                    msg.role === 'user'
                      ? 'bg-red-600 text-white rounded-br-none'
                      : 'bg-white text-gray-800 shadow-md rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </p>
                  <span className="text-xs opacity-60 mt-1 block">
                    {msg.timestamp.toLocaleTimeString('fr-FR', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-bl-none px-4 py-3 shadow-md">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.1s]"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Actions rapides */}
          <div className="px-4 py-2 bg-white border-t border-gray-200 overflow-x-auto">
            <div className="flex gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action.message)}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-xs font-medium text-gray-700 whitespace-nowrap transition-all"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Formulaire d'envoi */}
          <form onSubmit={sendMessage} className="p-4 bg-white border-t border-gray-200 rounded-b-2xl">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez votre question..."
                disabled={isLoading}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100 text-sm"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                aria-label="Envoyer"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Contact direct */}
          <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 rounded-b-2xl">
            <p className="text-xs text-gray-600 mb-2 font-medium">Contact direct :</p>
            <div className="flex flex-wrap gap-3 text-xs">
              <a href="tel:+22901577696233" className="flex items-center gap-1 text-red-600 hover:text-red-700">
                <Phone className="w-3 h-3" />
                <span>+229 01 57 76 96 33</span>
              </a>
              <a href="mailto:contact@asworld.tech" className="flex items-center gap-1 text-red-600 hover:text-red-700">
                <Mail className="w-3 h-3" />
                <span>Email</span>
              </a>
              <span className="flex items-center gap-1 text-gray-600">
                <MapPin className="w-3 h-3" />
                <span>Guinkomey, Cotonou</span>
              </span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
    </>
  );
};

export default AIChatbot;