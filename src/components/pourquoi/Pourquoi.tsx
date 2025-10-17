import image from '@/components/images/DrAsuka.jpg'
import PourquoiComponentFormat from './PourquoiComponentFormat'
import technicien from "@/components/images/technicien.svg"
import sthetoscope from "@/components/images/sthetoscope rouge 1.svg"
import reparation from "@/components/images/reparation.svg"

export type PourquoiComponent = {
    icon:string,
    titre:string,
    description:string
}
export default function Pourquoi(){
    const components:PourquoiComponent[] = [
        {
            icon: sthetoscope ,
            titre:'Diagnostic gratuit',
            description:'Évaluation complète sans engagement'
        },
        {
           
            icon: reparation,
            titre:'Réparation rapide',
            description:'La plupart des réparations en 24-48h'
        },
        {
            
            icon: technicien,
            titre:'Techniciens experts',
            description:'Plus de 10 ans d\'expérience'
        }
    ]
    return(
        <div className="grid grid-cols-2 ">
            <div className='p-[45px] flex flex-col text-left mb-[50px]'>
                 <div className='text-center'>
                    <div className="text-4xl font-bold">Pourquoi <span className="text-[var(--as-primary)]">choisir</span>  Docteur Asuka ? </div>
                    <div className="text-[var(--as-muted)]">Notre engagement : un service de qualité, transparent et rapide</div>
                </div>
                <div className="grid grid-cols-2 ">
                    {components.map((component)=>(
                      <PourquoiComponentFormat titre={component.titre} icon={component.icon} description={component.description}/>    
                    ))}
                </div>
            </div>
            <div className='h-full flex flex-col justify-end overflow-hidden    '>
                <img src={image} alt="" className='rounded-tl-[150px]  w-[760px]' />           
            </div>
        </div>
    )
}