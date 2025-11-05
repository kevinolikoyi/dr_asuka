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
        <div className="grid grid-cols-1 lg:grid-cols-2 " id='pourquoi'>
            <div className='lg:pl-[90px] px-9 flex flex-col lg:items-start items-center lg:text-left text-center  pb-[137px] px-4 lg:px-0 gap-[40px]'>
                 <div className='flex flex-col items-center gap-[13px]'>
                    <div className="text-3xl font-bold">Pourquoi <span className="text-[var(--as-primary)]">choisir</span>  Docteur Asuka ? </div>
                    <div className="text-[var(--as-muted)] text-sm">Notre engagement : un service de qualité, transparent et rapide</div>
                </div>
                <div className="grid lg:grid-cols-2 mt-[49px] gap-[47px]">
                    {components.map((component,index)=>{                       
                        return (<div key={index} className= "row-span-2 flex flex-col justify-center">
                            <PourquoiComponentFormat titre={component.titre} icon={component.icon} description={component.description}/>    
                        </div>
                    )})}
                </div>
            </div>
            <div className='h-full flex flex-col items-end overflow-hidden w-full  '>
                <img src={image} alt="" className='lg:rounded-tl-[150px] lg:w-[760px] w-full h-screen object-cover mt-[46px]' />           
            </div>
        </div>
    )
}