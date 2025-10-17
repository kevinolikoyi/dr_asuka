import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from "../ui/carousel";
import image1 from "../images/image1.jpg"
import image2 from "../images/image2.jpg"
import image3 from "../images/image3.jpg"
import image4 from "../images/image4.jpg"
import image5 from "../images/image5.jpg"
import CarouselComponentFormat from "./CarouselComponent";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";
import { Circle } from "lucide-react";
import ButtonSR from "../buttons/ButtonSR";
import { Button } from "../ui/button";


export default function CarouselApp(){
    const carouselAsset = [
        {
            id:"1",
            Titre:"Réparation d’ordinateur portable ",
            Description:"Nos techniciens experts diagnostiquent et réparent tous types de problèmes sur vos ordinateurs portables : écrans cassés, claviers défaillants, problèmes de batterie et bien plus encore.",
            Image:{
                chemin:image1,
            },
            Button:<ButtonSR/>
        },
        {
            id:"2",
            Titre:"Smartphones et Tablettes",
            Description:"Écrans brisés, batteries défectueuses, boutons qui ne répondent plus ? Nous réparons tous vos appareils mobiles avec des pièces de qualité et une garantie de 6 mois",
            Image:{
                chemin:image2,
                from:"en bas"
            },
            Button:<ButtonSR/>
        },
        {
            id:"3",
            Titre:"Maintenance préventive",
            Description:"Évitez les pannes coûteuses grâce à nos services de maintenance préventive. Nettoyage, mise à jour logicielle et optimisation de vos appareils électroniques.",
             Image:{
                chemin:image3,
            },
            Button:<ButtonSR/>

        },
        {
            id:"4",
            Titre:"Support technique entreprise",
            Description:"Solutions sur mesure pour les entreprises : contrats de maintenance, support technique dédié et intervention rapide sur site pour minimiser les temps d'arrêt.",
            Image:{
                chemin:image4,
                from:"gauche"
            },
            Button:<Button className="bg-[var(--btn-sr)] hover:bg-[var(--as-primary)]">Découvrir nos offfre</Button>
        },
        {
            id:"5",
            Titre:"Diagnostic gratuit et rapide",
            Description:"Profitez de notre diagnostic gratuit et sans engagement. Nous identifions le problème et vous proposons une solution adaptée à votre budget en toute transparence.",
            Image:{
                chemin:image5,
            },
            Button:<Button className="bg-[var(--btn-sr)] hover:bg-[var(--as-primary)]">Diagnostic gratuit</Button>
        },
        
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
        <div className="relative w-full">
            <Carousel
                plugins={[
                    Autoplay({
                        delay: 10000,
                    }),
                ]}
                opts={{
                    loop:true
                }}
                setApi={setApi}
                className="w-full"
            >
                <CarouselContent>
                {carouselAsset.map((asset,index)=>(
                    <CarouselItem key={asset.id} className="pl-0">
                        <CarouselComponentFormat Titre={asset.Titre} Description={asset.Description} Image={asset.Image.chemin} ImageAnimation={asset.Image.from} Button={asset.Button} active={current==index}/>
                    </CarouselItem>
                ))}
                </CarouselContent>
            </Carousel>

            <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-[5px]">
                    {Array.from({ length:count }).map((_, index) => (
                        <Circle
                            key={index}
                            onClick={() =>{
                                api?.scrollTo(index)                            
                            }}
                            className={` h-4 cursor-pointer transition-all duration-200 ${
                            current === index
                                ? "fill-[var(--as-primary)] text-[var(--as-primary)] opacity-100 w-[28px] h-[8px] border-[var(--as-primary)] bg-[var(--as-primary)] rounded-lg "
                                : "fill-white text-white opacity-50 hover:opacity-80 w-[8px] h-[8px]"
                            }`}
                        />
                    ))}
            </div>
        </div>
    )
}