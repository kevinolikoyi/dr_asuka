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
        <div className="grid grid-cols-1 lg:grid-cols-2 ">
            <div className='lg:pl-[90px] px-9 flex flex-col lg:items-start items-center lg:text-left text-center  py-[50px] lg:py-[100px] px-4 lg:px-0 gap-[40px]'>
                 <div className='text-center '>
                    <div className="text-3xl font-bold">Pourquoi <span className="text-[var(--as-primary)]">choisir</span>  Docteur Asuka ? </div>
                    <div className="text-[var(--as-muted)] text-sm">Notre engagement : un service de qualité, transparent et rapide</div>
                </div>
                <div className="grid lg:grid-cols-2 mt-[50px] gap-[40px]">
                    
                    {components.map((component,index)=>{
                        
                        return (<div key={index} className={`${index===1 ? "row-span-2 flex flex-col justify-center":""} `}>
                            <PourquoiComponentFormat titre={component.titre} icon={component.icon} description={component.description}/>    
                        </div>
                    )})}
                </div>
            </div>
            <div className='h-full flex flex-col justify-end items-end overflow-hidden w-full ml-12 mt-5'>
                <img src={image} alt="" className='rounded-tl-[150px]  w-[760px]' />           
            </div>
        </div>
    )
}