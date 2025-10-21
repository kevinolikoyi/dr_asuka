import ButtonEnvoyez from "../buttons/ButtonEnvoyer";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import star from "@/components/images/Starburst Shape.svg"

export default function ContactForm(){
    return(
        <div className="relative lg:w-[516px] h-[648px] w-[339px] lg:mx-[129px]">
            {/* Carte noire derrière */}
            <div className="absolute bottom-[32px] right-[40px] w-full h-full bg-black rounded-[20px] -z-10"></div>

            {/* Carte rouge derrière légèrement décalée */}
            <div className="absolute top-[32px] left-[42px] w-full h-full bg-red-600 rounded-[20px] -z-20"></div>

            {/* Carte blanche avec formulaire */}
            <Card className="absolute top-0 left-0 lg:w-[516px] h-[648px] p-6 rounded-[20px] bg-white shadow-lg z-10">
                <CardContent>
                    <div className="grid gap-[24px]">
                        <div className="grid gap-[12px]">
                            <Label className="font-bold text-xl inline-flex gap-0"><span>Nom</span><img src={star} className="mb-[11px] ml-[6px]"/></Label>
                            <Input placeholder="John BILL" />
                        </div>
                        <div className="grid gap-[12px]">
                            <Label className="font-bold text-xl  inline-flex gap-0">Email<img src={star} className="mb-[11px] ml-[6px]"/></Label>
                            <Input placeholder="johnbill@gmail.com" />
                        </div>
                        <div className="grid gap-[12px]">
                            <Label className="font-bold text-xl  inline-flex gap-0">Services<img src={star} className="mb-[11px] ml-[6px]"/></Label>
                            <Input placeholder="Sélectionnez le service..." />
                        </div>
                        <div className="grid gap-[12px]">
                            <Label className="font-bold text-xl  inline-flex gap-0">Message<img src={star} className="mb-[11px] ml-[6px]"/></Label>
                            <Textarea placeholder="Saisissez votre message..." rows={5}/>
                        </div>

                        <ButtonEnvoyez/>
                    </div>
                </CardContent>
            </Card>
        </div>

    )
}