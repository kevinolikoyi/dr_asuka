import { type PourquoiComponent } from "./Pourquoi"

interface PourquoiComponentProps extends PourquoiComponent {}

export default function PourquoiComponentFormat({titre, icon, description}:PourquoiComponentProps){
    return(
        <div className="flex flex-col gap-[18px] text-left w-[195px] shadow-lg p-[20px] rounded-[10px]" >
            <img src={icon} alt="" className="w-[64px]"/>
            <div className="text-xl font-extrabold">{titre}</div>
            <div className="text-sm font-light">{description}</div>
        </div>
    )
}