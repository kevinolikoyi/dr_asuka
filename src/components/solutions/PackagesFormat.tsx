import ButtonSelectionner from "../buttons/ButtonSelectionner";
import { Card, CardContent, CardDescription, CardTitle } from "../ui/card";
import type { Package } from "./Solution";
import CheckCircle from "@/components/images/Check Mark.svg"

// interface PackagesProps extends Package{}

export default function PackagesFormat({titre, description, prix, periode, condition, details, poste, populaire}:Package         ){
    return(
        <div className={`relative ${populaire ?' mt-[42px]' :''}`}>
            {populaire &&   
                <div className="uppercase font-bold text-white bg-[var(--as-primary)] pb-[31px]  pt-[15px] rounded-t-[20px] absolute -top-12 max-w-[303px] w-full">{populaire}</div>
            }
            <Card className={`max-w-[303px] border relative rounded-[20px] shadow-none ${populaire ? "border-[var(--as-primary)] lg:mb-[140px] " : "border-[#DFADAD]"}`}>
                {poste &&
                    <div className="bg-[#EEEEEE] rounded-tr-[20px] rounded-bl-[20px] w-[179px] absolute top-0 right-0">{poste}</div>
                }
                <CardContent className="grid gap-[20px] text-left mt-[56px]">
                    <CardTitle className="font-bold">{titre}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                    <div className="text-2xl text-[var(--as-primary)] font-bold">{prix?.toLocaleString('fr-FR') ?? 0} FCFA<span className="text-sm font-light">{periode}</span></div>
                    <div className="font-extrabold ">{condition}</div>
                    <ButtonSelectionner prix={prix} pack={titre}/>
                    <div>
                        <div className="font-bold">{details.title}</div>
                        <div className="ml-2 grid ">
                            <ul className="space-y-2">
                                {details.liste.map((detail)=>(
                                    <li className="flex items-start gap-2">
                                        <img src={CheckCircle} className="w-5 h-5 mt-[2px]"/>
                                        <span> {detail}</span>
                                    </li>
                                ))}
                            </ul>

                        </div>
                    </div>
                </CardContent>
            </Card>   
        </div>
    )
}