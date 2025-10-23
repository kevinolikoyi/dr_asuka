import type { ReactNode } from "react";
import ServicesComponentFormat from "./servicesComponentFormat";
import { Monitor, Smartphone } from "lucide-react";
type component = {
    number:string
    title:string
    description:string
    icon:ReactNode
}
export default function services(){

    const components:component[] = [
        {
            number:"01",
            title:"Smartphones",
            description:"Réparation d'écrans, batteries, boutons et plus encore",
            icon:<Smartphone/>
        },
        {
          number:"02",
          title:"Ordinateurs",
          description:"Diagnostic, réparation hardware et software",
          icon:<Monitor/>
        },
        {
          number:"03",
          title:"Tablettes",
          description:"Remplacement d'écrans, réparation de connecteurs",
          icon:<Monitor/>
        },
      
    ]
    return(
        <section className="gap-4 mb-[131px] mt-[73px] flex flex-col items-center px-[70px]">
            <div className="flex flex-col lg:items-center lg:text-center  lg:w-[600px] w-full">
                <div className="text-3xl font-bold">Nos <span className="text-[var(--as-primary)]">services</span> de réparation</div>
                <div className="text-[var(--as-muted)] mt-4">Nous intervenons sur tous types d'appareils électroniques avec des pièces de qualité.</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[125px] mt-[75px] items-stretch">
                {components.map((component)=>(
                    <ServicesComponentFormat title={component.title} icon={component.icon} number={component.number} description={component.description}/>
                ))}
            </div>
        </section>
    )
}