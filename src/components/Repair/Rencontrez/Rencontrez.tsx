import { Card, CardContent } from "@/components/ui/card";
import Rencontre from "@/components/images/Generated Image October 30, 2025 - 3_28PM (1).png";


export default function Rencontrez() {
    return (
        <section className="bg-[#eeeff1] px-30 py-20">
            <Card className="shadow-none border-0">
                <CardContent>
                    <div className="flex items-center">
                        <div className="bg-[#eeeff1] rounded-[20px]">
                            <img src={Rencontre} alt="Rencontre" className="h-auto mr-10" />
                        </div>
                            <div className="text-5xl font-bold font-gilroy leading-snug ">
                                Rencontrer une équipe <span className="text-[var(--as-primary)]">accueillante</span>
                            </div>
                    </div>
                   
                </CardContent>
            </Card>
        </section>
    )
}
