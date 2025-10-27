import {  RectangleVertical} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import type { Temoignage } from "./Temoignage";
import etoile from "@/components/images/3f9cafec8598499e995cc1ac57ae24a7dc8de6e6 (1).png"
import quote from "@/components/images/58926254849b54f99cf4dcf223c9c19dd33147fd.png"


// interface TemoignageCarouselComponentProps extends Temoignage{}

export default function TemoignageCarouselComponentFormat({titre, citation, nom, profil}:Temoignage ) {
    return(         
            <Card className="h-[244px] lg:w-[325px] relative rounded-[20px]">
                <CardContent className="">
                    <div className="h-[172px] grid text-left">
                        <div className="flex justify-between mb-[22px]">    
                            <img src={quote} alt="star" className="w-[20px] h-[20px] "/>
                            <div className="flex">
                                <img src={etoile} alt="star" className="w-[10.4px] h-[10.4px]"/>
                                <img src={etoile} alt="star" className="w-[10.4px] h-[10.4px]"/>
                                <img src={etoile} alt="star" className="w-[10.4px] h-[10.4px]"/>
                                <img src={etoile} alt="star" className="w-[10.4px] h-[10.4px]"/>
                                <img src={etoile} alt="star" className="w-[10.4px] h-[10.4px]"/>
                            </div>
                        </div>
                        <div className="mb-[31px] text-[16px]" style={{ fontFamily: "'Roboto', sans-serif" }}>
                            {citation}
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-[51px] h-[51px] rounded-full bg-cover" style={{backgroundImage:`url(${profil})`}}></div>
                            <div className="text-left">
                                <div className="font-extrabold font-gilroy text-[15px]">{nom}</div>
                                <div className="text-sm font-light font-gilroy  text-[12px]">{titre}</div>
                            </div>
                        </div>
                    </div>
                </CardContent>
                <RectangleVertical className="absolute w-[6px] h-[96px] bg-[var(--as-primary)] -right-1 lg:left-[320px] top-[74px] rounded-[20px] text-[var(--as-primary)]"/>

            </Card>
    
    )    
}