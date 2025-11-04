import { Card, CardContent } from "@/components/ui/card";
import Rencontre from "@/components/images/Generated Image October 30, 2025 - 3_28PM (1).png";


export default function Rencontrez() {
    return (
        <section className="bg-[#eeeff1] px-30 py-20 flex flex-col items-center">
                <div className="text-5xl font-bold font-gilroy leading-snug max-w-xl">
                    Rencontrez une équipe <span className="text-[var(--as-primary)]">accueillante</span>
                </div>
                <div className="text-xl max-w-4xl my-8 text-muted-foreground">Amenez votre appareils à notre showroom. Notre équipe est prête à vous accueil pour vous servir rapidement. Obtenez rapidement un prédiagnotique vous permentant d'avoir une idée du problème de votre appareils</div>
            <Card className="shadow-none border-0">
                <CardContent>
                    <div className="flex items-center">
                        <div className="">
                            <img src={Rencontre} alt="Rencontre" className="h-150 -m-6 " />
                        </div>         
                    </div>
                   
                </CardContent>
            </Card>
        </section>
    )
}
