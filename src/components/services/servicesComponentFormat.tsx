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
            <div className="bg-[var(--as-primary)] text-white font-extrabold absolute w-[76px] h-[76px] rounded-full left-[179px] text-[21px] -top-2">
               <span className="absolute mt-2">{number}</span> 
            </div>
            <Card className="relative bg-[var(--as-black)] text-white rounded-none rounded-tr-[113.5px] w-[249px] h-[227px] border-none">
                <CardContent className="text-center ">
                    <div className="text-left flex flex-col gap-[22px] w-[149px]">
                        <div className="bg-[var(--as-primary)] w-[50px] h-[50px] flex items-center justify-center rounded-full" >
                            {icon}
                        </div>
                        <div className="font-bold">{title}</div>
                        <div className="font-light">{description}</div>
                    </div>
                    </CardContent>
            </Card>
        </div>    
    )
}