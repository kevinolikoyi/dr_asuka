import React, { useState } from 'react';
import { 
  Smartphone, 
  Laptop, 
  Battery, 
  Droplets, 
  Shield, 
  Zap,
  ThermometerSun,
  AlertTriangle,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface Tip {
  id: number;
  category: 'smartphone' | 'ordinateur' | 'general';
  icon: React.ReactNode;
  title: string;
  description: string;
  tips: string[];
  color: string;
  hover?:string;
}

const Astuces: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'smartphone' | 'ordinateur' | 'general'>('all');

  const categories = [
    { id: 'all', label: 'Tous', icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: 'smartphone', label: 'Smartphones', icon: <Smartphone className="w-5 h-5" /> },
    { id: 'ordinateur', label: 'Ordinateurs', icon: <Laptop className="w-5 h-5" /> },
    { id: 'general', label: 'Général', icon: <Shield className="w-5 h-5" /> }
  ];

  const tipsData: Tip[] = [
    {
      id: 1,
      category: 'smartphone',
      icon: <Battery className="w-6 h-6" />,
      title: "Prolonger la durée de vie de votre batterie",
      description: "Des gestes simples pour optimiser l'autonomie",
      tips: [
        "Évitez de charger votre téléphone toute la nuit",
        "Maintenez la charge entre 20% et 80%",
        "Désactivez le Bluetooth et le Wi-Fi quand inutilisés",
        "Réduisez la luminosité de l'écran",
        "Fermez les applications en arrière-plan"
      ],
      color: "bg-[var(--as-black)]",
    },
    {
      id: 2,
      category: 'smartphone',
      icon: <Droplets className="w-6 h-6" />,
      title: "Que faire si votre téléphone tombe dans l'eau ?",
      description: "Réagissez vite avec ces étapes cruciales",
      tips: [
        "Éteignez immédiatement l'appareil",
        "Retirez la carte SIM et la batterie (si possible)",
        "Séchez avec un chiffon doux, ne secouez pas",
        "Placez dans du riz pendant 24-48h",
        "Consultez un professionnel rapidement"
      ],
      color: "bg-[var(--as-black)]"
    },
    {
      id: 3,
      category: 'ordinateur',
      icon: <ThermometerSun className="w-6 h-6" />,
      title: "Éviter la surchauffe de votre ordinateur",
      description: "Protégez votre PC des températures élevées",
      tips: [
        "Nettoyez régulièrement les ventilateurs",
        "Utilisez sur une surface plane et dure",
        "Ne bloquez pas les aérations",
        "Évitez l'exposition directe au soleil",
        "Utilisez un support ventilé si nécessaire"
      ],
      color: "bg-[var(--as-black)]"
    },
    {
      id: 4,
      category: 'ordinateur',
      icon: <Zap className="w-6 h-6" />,
      title: "Optimiser les performances de votre PC",
      description: "Maintenez votre ordinateur rapide et efficace",
      tips: [
        "Désinstallez les programmes inutilisés",
        "Effectuez les mises à jour régulièrement",
        "Nettoyez les fichiers temporaires",
        "Utilisez un antivirus performant",
        "Défragmentez le disque dur (HDD uniquement)"
      ],
      color: "bg-[var(--as-black)]"
    },
    {
      id: 5,
      category: 'general',
      icon: <Shield className="w-6 h-6" />,
      title: "Protéger vos données personnelles",
      description: "Sécurisez vos informations importantes",
      tips: [
        "Utilisez des mots de passe forts et uniques",
        "Activez l'authentification à deux facteurs",
        "Sauvegardez régulièrement vos données",
        "Méfiez-vous des emails suspects (phishing)",
        "Installez uniquement des applications de confiance"
      ],
      color: "bg-[var(--as-black)]",
      hover:"bg-["
    },
    {
      id: 6,
      category: 'general',
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Signes qu'il faut consulter un technicien",
      description: "Ne tardez pas si vous remarquez ces symptômes",
      tips: [
        "Lenteur inhabituelle et persistante",
        "Surchauffe excessive de l'appareil",
        "Bruits étranges (clics, bourdonnements)",
        "Écran qui scintille ou présente des lignes",
        "Redémarrages intempestifs fréquents"
      ],
      color: "bg-[var(--as-black)]"
    }
  ];

  const filteredTips = selectedCategory === 'all' 
    ? tipsData 
    : tipsData.filter(tip => tip.category === selectedCategory);

  return (
    <section className="py-20 px-5 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-12 max-w-[350px] ">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Astuces & <span className="text-[var(--as-primary)]">Conseils</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des conseils d'experts pour prolonger la durée de vie de vos appareils 
            et éviter les pannes coûteuses
          </p>
        </div>

        {/* Filtres par catégorie */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-[var(--as-primary)] text-white shadow-lg shadow-red-500/30 scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Grille de cartes */}
       <div
  className={`grid gap-6 justify-center ${
    filteredTips.length === 2 
      ? 'grid-cols-1 md:grid-cols-2 md:max-w-4xl md:mx-auto' 
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
  }`}
>
  {filteredTips.map((tip, index) => (
  <div
  key={tip.id}
  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2 max-w-sm mx-auto"
  style={{ animationDelay: `${index * 100}ms` }}
>
  {/* Header coloré */}
  <div
    className={` ${tip.color} p-6 text-white relative overflow-hidden transition-colors duration-300 group-hover:bg-[var(--as-primary)]`}
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
    <div className="relative z-10 flex items-start gap-4">
      <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
        {tip.icon}
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-bold mb-2">{tip.title}</h3>
        <p className="text-sm text-white/90">{tip.description}</p>
      </div>
    </div>
  </div>

  {/* Contenu */}
  <div className="p-6">
    <ul className="space-y-3">
      {tip.tips.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3 group/item">
          <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5 group-hover/item:translate-x-1 transition-transform" />
          <span className="text-sm text-gray-700 leading-relaxed text-left">
            {item}
          </span>
        </li>
      ))}
    </ul>
  </div>

  {/* Footer */}
  <div className="px-6 pb-6">
    <button className="w-full bg-gray-100 hover:bg-red-600 text-gray-700 hover:text-white font-semibold py-3 rounded-lg transition-all duration-300 group-hover:shadow-lg">
      En savoir plus
    </button>
  </div>
</div>

  ))}
</div>
        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-red-600 to-red-700 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden w-full">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Besoin d'une intervention professionnelle ?
            </h3>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Nos experts sont là pour diagnostiquer et réparer tous vos appareils. 
              Diagnostic gratuit et sans engagement !
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-red-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all shadow-xl hover:scale-105">
                📞 Appelez-nous : +229 01 57 76 96 33
              </button>
             <button
                className="bg-red-800 text-white px-8 py-4 rounded-full flex items-center gap-2 font-bold hover:bg-red-900 transition-all shadow-xl hover:scale-105"
                onClick={() => {
                  window.open("https://wa.me/22957769633", "_blank");
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"  className="bi bi-whatsapp " viewBox="0 0 16 16">
                   <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
                </svg> 
                Prendre rendez-vous
              </button>
            </div>
          </div>
        </div>

        {/* Note de prévention */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-xl">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-yellow-900 mb-2">⚠️ Important</h4>
              <p className="text-sm text-yellow-800 leading-relaxed">
                Ces astuces sont des recommandations générales. En cas de problème grave ou de doute, 
                consultez immédiatement un professionnel pour éviter d'endommager davantage votre appareil. 
                Dr Asuka propose un <strong>diagnostic gratuit</strong> pour tous vos appareils.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Astuces;