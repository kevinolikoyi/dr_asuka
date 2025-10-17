import ButtonEnvoyez from "../buttons/ButtonEnvoyer";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

export default function ContactForm(){
    return(
        <div className="relative w-[516px] h-[648px] mx-[129px]">
            {/* Carte noire derrière */}
            <div className="absolute bottom-[32px] right-[40px] w-full h-full bg-black rounded-[20px] -z-10"></div>

            {/* Carte rouge derrière légèrement décalée */}
            <div className="absolute top-[32px] left-[42px] w-full h-full bg-red-600 rounded-[20px] -z-20"></div>

            {/* Carte blanche avec formulaire */}
            <Card className="absolute top-0 left-0 w-[516px] h-[648px] p-6 rounded-[20px] bg-white shadow-lg z-10">
                <CardContent>
                    <div className="grid gap-[24px]">
                        <div className="grid gap-[12px]">
                            <Label className="font-bold text-2xl">Nom</Label>
                            <Input placeholder="John BILL" />
                        </div>
                        <div className="grid gap-[12px]">
                            <Label className="font-bold text-2xl">Email</Label>
                            <Input placeholder="johnbill@gmail.com" />
                        </div>
                        <div className="grid gap-[12px]">
                            <Label className="font-bold text-2xl">Services</Label>
                            <Input placeholder="Sélectionnez le service..." />
                        </div>
                        <div className="grid gap-[12px]">
                            <Label className="font-bold text-2xl">Message</Label>
                            <Textarea placeholder="Saisissez votre message..." rows={5}/>
                        </div>

                        <ButtonEnvoyez/>
                    </div>
                </CardContent>
            </Card>
        </div>

    )
}