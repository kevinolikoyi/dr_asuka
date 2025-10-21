import { Card, CardContent } from "../ui/card";
import type { ReactNode } from "react";

interface ServiceComponentProps{
    title:string
    number:string
    description:string
    icon:ReactNode
}

export default function ServicesComponentFormat({title,number,description,icon}:ServiceComponentProps){
    return(
        
        <div className="relative ">
            <div className="bg-[var(--as-primary)] text-white font-extrabold absolute w-[76px] h-[76px] rounded-full left-[179px] text-[21px] -top-[11px] pt-[17px] pl-[35px] pr-[19px] pb-[33px]">
               <span className="">{number}</span> 
            </div>
            <Card className="relative bg-[var(--as-black)] text-white rounded-none rounded-tr-[113.5px] w-[249px] h-[230px] border-none">
                <CardContent className="text-center text-left flex flex-col gap-[22px] pl-[41px] ">
                   
                        <div className="bg-[var(--as-primary)] w-[50px] h-[50px] flex items-center justify-center rounded-full" >
                            {icon}
                        </div>
                        <div className="font-bold">{title}</div>
                        <div className="font-light">{description}</div>
                   
                    </CardContent>
            </Card>
        </div>    
    )
}