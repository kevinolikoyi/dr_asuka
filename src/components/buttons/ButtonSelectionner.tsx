import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogClose, DialogTrigger, DialogDescription, DialogTitle } from "../ui/dialog";
import { XCircleIcon } from "lucide-react";
import FedaPay from "@/components/buttons/FedaPay"
import KkiaPay from "@/components/buttons/KkiaPay"

export default function ButtonSelectionner({prix, pack}:{prix:number, pack:string}){
    return(
        <Dialog>
            <DialogTrigger>
                <Button className="border text-[var(--as-primary)] border-[var(--as-primary)] hover:bg-[var(--as-primary)] hover:text-white w-full"> Sélectionner</Button>

            </DialogTrigger>
            <DialogContent className="lg:max-w-4xl font-poppins mt-10" showCloseButton={false}>
                  <DialogClose className="flex justify-end">
                    <XCircleIcon fill="#E31A1D" color="white" width={"30px"}/>
                </DialogClose>
              <DialogHeader className="flex items-center">
                <DialogDescription className="text-muted-foreground mb-1">
                    Vous souscrivez au pack <span className="text-[var(--as-primary)]">{pack}</span>
                </DialogDescription>
                <DialogTitle className="text-2xl md:text-3xl font-bold text-[var(--as-primary)]">
                  Selectionner mode de paiement
                </DialogTitle>
              </DialogHeader>
              
              <div className="flex justify-center py-6 gap-15">
                
                
                <div className="bg-white rounded-lg shadow-md p-6  border hover:border-[var(--as-primary)]">
                    <FedaPay amount={prix}/>
                </div>

                
                <div className="bg-white rounded-lg shadow-md p-6 border hover:border-[var(--as-primary)]">
                    <KkiaPay prix={prix}/>
                </div>

               
              </div>
            </DialogContent>
        </Dialog>
    )
}