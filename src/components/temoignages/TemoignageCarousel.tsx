import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "../ui/carousel";
import TemoignageCarouselComponentFormat from "./TemoigeCarouselComponentFormat";
import type { Temoignage } from "./Temoignage";
import image from "@/components/images/6a0d1f0160f46a39bd78a1731f3f561124c46a69.png"
import rappeur from "@/components/images/dac.jpg"
import { Circle } from "lucide-react";


export default function TemoignageCarousel() {
     const Temoignages:Temoignage[]=[
        {
            citation:"Service excellent ! Mon iPhone a été réparé en 24h, comme neuf !",
            profil:rappeur,
            titre:"Rappeur",
            nom:"DAC"
        },
         {
            citation:"Très professionnel, prix transparent. Je recommande vivement.",
            profil:image,
            titre:"CEO",
            nom:"Pierre Martin"
        },
        {
            citation:"Équipe sympathique et compétente. Mon ordinateur portable fonctionne parfaitement.",
            profil:image,
            titre:"CEO",
            nom:"Sophie Leroy"
        },
          {
            citation:"Équipe sympathique et compétente. Mon ordinateur portable fonctionne parfaitement.",
            profil:image,
            titre:"CEO",
            nom:"Sophie Leroy"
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
        <div className="relative px-4 mb-[50px]">
            <Carousel
                setApi={setApi}
            >
                    <CarouselContent className="-ml-0">
                        {Temoignages.map((temoignage)=>(
                            <CarouselItem className="lg:basis-1/3 md:basis-1/2 lg:pl-[20px] pl-4" key={temoignage.nom}>
                                <TemoignageCarouselComponentFormat titre={temoignage.titre} profil={temoignage.profil} nom={temoignage.nom} citation={temoignage.citation} />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="text-black"/>
                    <CarouselNext className="text-black"/>
            </Carousel>
               <div className="absolute -bottom-[53px] left-1/2 z-20 flex -translate-x-1/2 gap-[5px]">
                    {Array.from({ length: count }).map((_, index) => (
                        <Circle
                            key={index}
                            onClick={() => {
                                api?.scrollTo(index)
                            }}
                            className={`h-4 cursor-pointer transition-all duration-200 ${
                                current === index
                                    ? "fill-[var(--as-primary)] text-[var(--as-primary)] opacity-100 w-[28px] h-[8px] border-[var(--as-primary)] bg-[var(--as-primary)] rounded-lg"
                                    : "fill-white text-white opacity-50 hover:opacity-80 w-[8px] h-[8px]"
                            }`}
                        />
                    ))}
                </div>
            
        </div>
    )    
}