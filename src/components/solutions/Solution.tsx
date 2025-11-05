import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "../ui/carousel";
import PackagesFormat from "./PackagesFormat";
import image from "@/components/images/ICONE_LOGO_DR-ASUKA-01 1.png"
import { Circle } from "lucide-react";


export type Package = {
    titre:string
    description:string
    prix:string
    periode:string
    condition:string
    poste?:string
    populaire?:string
    details:{
        title:string,
        liste:string[]
    }
}

export default function Solution(){
    const Packages:Package[]=[
        {
            titre:"Formule Découverte",
            description:"Essayez nos services gratuitement pendant 2 semaines !",
            prix:"0 FCFA",
            periode:"/ pour 2 semaines",
            condition:"Sans engagement – Découvrez notre savoir-faire avant tout contrat",
            details:{
                title:"Inclus dans votre essai :",
                liste:[
                    "Diagnostic complet de votre parc informatique (PC, serveurs, réseaux)",
                    "Réparation express des pannes critiques",
                    "Sensibilisation de votre personnel à la sécurité des données",
                    "Rapport personnalisé avec recommandations stratégiques"
                ]
            }
        },
        {
            titre:"PACK SAFE PRO",
            description:"La solution économique pour un parc informatique toujours opérationnel.",
            prix:"140.000 FCFA",
            periode:"/ mois",
            condition:"2 semaines d’essai gratuit pour les nouveaux clients",
            poste:"jusqu'à 20 postes",
            details:{
                title:"Bénéficiez de :",
                liste:[
                    "Audit initial complet",
                    "Nettoyage physique préventif (4 fois/an soit 1 par trimestre)",
                    "Contrôle mensuel : antivirus, mises à jour, sécurité",
                    "Support à distance illimité + intervention logicielle (sous 48h)",
                    "Rapport trimestriel de santé du parc",
                    "Sensibilisation à la cybersécurité (1 session annuelle)",
                    "Maintenance curative (après diagnostic et devis validé)"
                ]
            }
        },
        {
            titre:"PACK SAFE BUSINESS",
            description:"L’offre de performance pour les entreprises qui ne tolèrent aucun arrêt.",
            prix:"350.000 FCFA",
            periode:"/ mois",
            condition:"2 semaines d’essai gratuit pour les nouveaux clients",
            poste:"Jusqu’à 50 postes",
            populaire:"Le plus populaire",
            details:{
                title:"Inclut tout le Pack Safe Pro + :",
                liste:[
                    "Maintenance préventive avancée (BIOS, firmware, disques, mémoire)",
                    "Intervention prioritaire sur site (<24h)",
                    "Gestion du stock de pièces critiques",
                    "Monitoring 24/7 automatisé",
                    "Ateliers pratiques de cybersécurité pour le personnel",   
                ]
            }
        },
         {
            titre:"PACK SAFE PREMIUM",
            description:"L’externalisation totale pour une continuité garantie.",
            prix:"750.000 FCFA",
            periode:"/ mois",
            condition:"2 semaines d’essai gratuit pour les nouveaux clients",
            poste:"Jusqu’à 100 postes ",
            details:{
                title:"Inclut tout le Pack Business + :",
                liste:[
                    "Audit IT global & plan d’optimisation personnalisé",
                    "Gestion complète du parc (Full IT Outsourcing)",
                    "Plan de conformité & protection des données sensibles",
                    "Mise à disposition de machines de secours",
                    "Programme de sensibilisation continue (sécurité, phishing, protection)",   
                ]
            }
        }
    ]
    
    const [api,setApi]=useState<CarouselApi>()
    const [count, setCount] = useState<number>(0)
    const [current,setCurrent]=useState<number>(0)
    useEffect(()=>{
        if (!api) {
            return
        }
        setCount(api.scrollSnapList().length)
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap())
        })
    },[api])
    return(
        <section style={{backgroundImage:`url(${image})`}} className="bg-cover bg-bottom" id="solution">
            <div className="flex flex-col pt-[153px] pb-[153px] items-center">
                <div className="mb-[39px] lg:w-[647px] px-[70px] flex flex-col items-center gap-[13px] ">
                    <div className="font-bold text-3xl">Solutions pour <span className="text-[var(--as-primary)]">entreprises</span></div>
                    <div className="text-[var(--as-muted)] lg:w-[485px] ">Des formules d'abonnement adaptées à vos besoins professionnels. Maintenance, réparation et support technique pour tous vos appareils.</div>
                </div>
              
             <div className="w-full overflow-x-auto py-2 px-[70px] hidden md:flex">
                <div className="flex gap-4 px-4 lg:grid lg:grid-cols-4 lg:gap-4 lg:px-0">
                    {Packages.map((pack) => (
                        <div key={pack.titre} className="flex flex-col justify-end">
                            <PackagesFormat
                                titre={pack.titre}
                                description={pack.description}
                                prix={pack.prix}
                                periode={pack.periode}
                                condition={pack.condition}
                                details={pack.details}
                                poste={pack.poste}
                                populaire={pack.populaire}
                            />
                        </div>
                    ))}
                </div>       
             </div>
             <div className="w-full py-2 items-center relative md:hidden">
                    <Carousel
                        setApi={setApi}
                    >
                        <CarouselContent>
                            {Packages.map((pack) => (
                                <CarouselItem key={pack.titre} className="flex flex-col justify-end items-center">
                                        <PackagesFormat
                                            titre={pack.titre}
                                            description={pack.description}
                                            prix={pack.prix}
                                            periode={pack.periode}
                                            condition={pack.condition}
                                            details={pack.details}
                                            poste={pack.poste}
                                            populaire={pack.populaire}
                                        />
                                
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                    <div className="absolute -bottom-2 left-1/2 z-20 flex -translate-x-1/2 gap-[5px]">
                        {Array.from({ length: count }).map((_, index) => (
                            <Circle
                                key={index}
                                onClick={() => {
                                    api?.scrollTo(index)
                                }}
                                className={`h-4 cursor-pointer transition-all duration-200 ${
                                    current === index
                                        ? "fill-[var(--as-primary)] text-[var(--as-primary)] opacity-100 w-[28px] h-[8px] border-[var(--as-primary)] bg-[var(--as-primary)] rounded-lg"
                                        : "fill-black text-black opacity-50 hover:opacity-80 w-[8px] h-[8px]"
                                }`}
                            />
                        ))}
                    </div>      
                </div>
            </div>
        </section>  
    )
}