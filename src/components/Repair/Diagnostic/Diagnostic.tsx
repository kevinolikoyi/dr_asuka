import { Card, CardContent } from "@/components/ui/card";
import ecran from '@/components/images/ecran_casse.png'
import charniere from '@/components/images/charniere.png'
import carte from '@/components/images/carte.png'
import bloc from '@/components/images/bloc.png'
import processeur from '@/components/images/processeur.png'

export default function Diagnostic () {
    return(
   <section className="bg-white px-30 py-20">
            <Card className="shadow-none border-0 bg-[#eeeff1] h-200">
                <CardContent>
                   <div className="flex relative">
                        <div className="bg-white flex items-center justify-center rounded-lg h-50 w-50 absolute right-0 -top-10">
                            <img src={ecran} alt="ecran"/>
                        </div>
                        <div className="h-100 w-100 absolute right-50 bg-white flex items-center justify-center rounded-lg top-70">
                            <img src={charniere} alt="charniere"  />
                        </div>
                        <div className="h-50 w-50 absolute right-30 bg-white flex items-center justify-center rounded-lg top-150">
                            <img src={carte} alt="carte"  />
                        </div>
                        <div className="h-50 w-50 absolute right-120 bg-white flex items-center justify-center rounded-lg top-30">
                            <img src={processeur} alt="processeur"/>
                        </div>
                   </div>
                   
                </CardContent>
            </Card>
        </section>
    )
}