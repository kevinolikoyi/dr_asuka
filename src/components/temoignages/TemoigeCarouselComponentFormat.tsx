import { Quote,  RectangleVertical, Star } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import type { Temoignage } from "./Temoignage";


interface TemoignageCarouselComponentProps extends Temoignage{}

export default function TemoignageCarouselComponentFormat({titre, citation, nom, profil}:TemoignageCarouselComponentProps) {
    return(         
            <Card className="h-[244px] lg:w-[325px] relative">
                <CardContent className="">
                    <div className="h-[172px] grid text-left">
                        <div className="flex justify-between">
                            <Quote className="text-[var(--as-primary)] fill-[var(--as-primary)]"/>
                            <div className="flex">
                                <Star className="text-yellow-500 fill-yellow-500"/>
                                <Star className="text-yellow-500 fill-yellow-500"/>
                                <Star className="text-yellow-500 fill-yellow-500"/>
                                <Star className="text-yellow-500 fill-yellow-500"/>
                                <Star className="text-yellow-500 fill-yellow-500"/>
                            </div>
                        </div>
                        <div>
                            {citation}
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-[51px] h-[51px] rounded-full bg-cover" style={{backgroundImage:`url(${profil})`}}></div>
                            <div className="text-left">
                                <div className="font-extrabold">{nom}</div>
                                <div className="text-sm font-light">{titre}</div>
                            </div>
                        </div>
                    </div>
                </CardContent>
                <RectangleVertical className="absolute w-[6px] h-[96px] bg-[var(--as-primary)] -right-1 lg:left-[320px] top-[74px] rounded-[20px] text-[var(--as-primary)]"/>

            </Card>
    
    )    
}