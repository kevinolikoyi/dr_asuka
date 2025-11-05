import type { ReactNode } from "react";
import ServicesComponentFormat from "./servicesComponentFormat";
import phone from "@/components/images/phone.svg"
import tablet from "@/components/images/smartphone rouge 1.svg"
import imac from "@/components/images/imac.svg"
import { MonitorSmartphone } from "lucide-react";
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
            icon:<img src={phone} alt="phone"/>
        },
        {
          number:"02",
          title:"Ordinateurs",
          description:"Diagnostic, réparation hardware et software",
        icon:<img src={imac} alt="imac"/>
        
        },
        {
          number:"03",
          title:"Tablettes",
          description:"Remplacement d'écrans, réparation de connecteurs",
            icon:<img src={tablet} alt="tablet"/>
        },
        //  {
        //   number:"04",
        //   title:"Autres",
        //   description:"Réparation et diagnostic de tout autres appareils",
        //     icon:<MonitorSmartphone/>
        // },
      
    ]
    return(
        <section className="gap-4 mb-[131px] mt-[73px] flex flex-col items-center px-[70px]" id="services">
            <div className="flex flex-col lg:items-center lg:text-center  lg:w-[647px] w-full" style={{ fontFamily: "'Roboto', sans-serif" }}>
                <div className="text-4xl font-bold w-full">Nos <span className="text-[var(--as-primary)]">services</span> de réparation</div>
                <div className="text-[var(--as-muted)] mt-4 inline w-full">Nous intervenons sur tous types d'appareils électroniques avec des pièces de qualité.</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[125px] mt-[75px] items-stretch">
                {components.map((component)=>(
                    <ServicesComponentFormat title={component.title} icon={component.icon} number={component.number} description={component.description}/>
                ))}
            </div>
        </section>
    )
}