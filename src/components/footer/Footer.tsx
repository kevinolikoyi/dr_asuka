import { Separator } from "../ui/separator";
import FooterLogo from "./FooterLogo";
import facebook from "@/components/images/facebook.svg"
import twitter from "@/components/images/twittter.svg"
import insta from "@/components/images/insta.svg"
import linkedIn from "@/components/images/linkedIn.png"
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

export default function Footer(){
   return(
        <div className="bg-[var(--as-black)] flex flex-col py-[44px] text-white w-full">
            <div className="flex justify-center mb-[38px] lg:px-[82px]">
                <div className="grid grid-cols-1  lg:grid-cols-4 gap-2 text-white text-center lg:text-left max-w-[1400px]">
                    <div className="flex flex-col gap-4 items-center lg:items-start max-w-[400px]" >
                        <FooterLogo className="w-[100px] h-[100px] mb-8"/>
                        <span className="-mt-[30px]">
                            Spécialiste en réparation d'appareils électroniques. 
                            Service professionnel, rapide et de confiance pour 
                            tous vos appareils.
                        </span> 
                        <div  className="text-white flex gap-[10px] mt-[29px]">
                            <img src={facebook} className=""/>
                            <img src={twitter} className=""/>
                            <img src={insta} className=""/>
                            <img src={linkedIn} className=""/>
                        </div>
                    </div>
                    <div className="flex flex-col justify-start  mt-[40px] gap-[20px] lg:ml-[43px]">
                        <div className="font-bold ">Lien rapide</div>
                        <ul className="space-y-[6px]">
                            <li><a href="/" className="hover:text-red-500 transition">Accueil</a></li>
                            <li><a href="#services" className="hover:text-red-500 transition">Service de réparation</a></li>
                            <li><a href="#pourquoi" className="hover:text-red-500 transition">Pourquoi-nous ?</a></li>
                            <li><a href="#temoignages" className="hover:text-red-500 transition">Témoignages</a></li>
                            <li><a href="#solution" className="hover:text-red-500 transition">Solutions entreprises</a></li>  
                            <li><a href="#contact" className="hover:text-red-500 transition">Contact</a></li>
                            <li><a href="/suivi" className="hover:text-red-500 transition">Suivi de réparation</a></li>
                        </ul>
                    
                    </div>
                <div className="flex flex-col justify-start mt-[40px] gap-[20px]">
                        <div className="font-bold">Nos services</div>
                        <ul className="space-y-[12px]">
                            <li>Réparation smartphones</li>
                            <li>Réparation ordinateurs</li>
                            <li>Réparation tablettes</li>
                            <li>Autres</li>
                        </ul>
                    </div>  
                    <div className="flex flex-col justify-start mt-[40px] gap-[12px]">
                        <div className="font-bold">Souscrivez à la newsletter</div>
                        <div className="relative">
                        <Input className="bg-white" placeholder="votre adresse email"/>
                        <Button className="bg-[var(--as-primary)] text-white absolute right-0 ">
                                <ArrowRight/>
                        </Button>
                        </div>
                    
                    </div>
                </div>
           </div>
           
           <Separator/>
         <div className="flex flex-col items-center lg:flex-row lg:justify-between mx-auto lg:mt-[46px] my-[48px] max-w-[1400px] lg:px-[82px] gap-[20px] w-full text-center lg:text-left">
            <div>&copy; 2025 <span className="font-bold">Dr Asuka</span>. Tous droits réservés.</div>
            <ul className="flex flex-col items-center lg:flex-row lg:space-x-[20px] space-y-[5px] lg:space-y-0">
                <li>Mentions légales</li>
                <li>CGU</li>
                <li>Confidentialité</li>
            </ul>
        </div>

        </div>
    )
    
}