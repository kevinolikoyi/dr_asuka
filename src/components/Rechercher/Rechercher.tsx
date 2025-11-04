import { useState } from "react";
import { Info, XCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

function Search() {
  const [ticketNumber, setTicketNumber] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSearch = () => {
    console.log("Recherche du ticket:", ticketNumber);
    // Logique de recherche ici
  };

 
  return (
    <div className="min-h-screen flex flex-col items-center bg-[#f5f5f5] pt-40 px-4" style={{fontFamily:"'Roboto',sans-serif"}}>
      {/* Header */}
      <div className="text-center mb-10" >
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" >
          Suivi de <span className="text-[var(--as-primary)]">réparation</span>
        </h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Suivez l'avancement de votre réparation en temps réel
        </p>
        {/* <a href="/processus" className="text-sm text-[var(--as-primary)]">Comprendre le processus de réparation</a > */}
      </div>

      {/* Card */}
      <div className="bg-[#ffffff] rounded-lg  w-full max-w-6xl p-6 md:p-8">
        {/* Card Header */}
        <div className="flex flex-col md:flex-row md:justify-between items-center mb-6">
          <h2 className="text-lg md:text-xl font-semibold text-card-foreground">
            Rechercher votre réparation
          </h2>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen} >
            <DialogTrigger asChild>
              <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                <span>Comment ça marche ?</span>
                <Info className="w-4 h-4 fill-[var(--as-primary)] text-white" />
              </button>
            </DialogTrigger>
            <DialogContent className="lg:max-w-4xl font-poppins mt-10" showCloseButton={false}>
                <DialogClose className="flex justify-end">
                    <XCircleIcon fill="#E31A1D" color="white" width={"30px"}/>
                </DialogClose>
              <DialogHeader className="flex items-center">
                <DialogDescription className="text-muted-foreground mb-1">
                  Comment ça marche ?
                </DialogDescription>
                <DialogTitle className="text-2xl md:text-3xl font-bold text-[var(--as-primary)]">
                  C'est très simple
                </DialogTitle>
              </DialogHeader>
              
              <div className="flex flex-col md:flex-row justify-around gap-[80px] py-6">
                {/* Step 1 */}
                <div className="flex flex-col items-center text-center flex-1">
                  <div className="w-12 h-12 rounded-full bg-[var(--as-primary)] text-primary-foreground flex items-center justify-center text-xl font-bold mb-3">
                    1
                  </div>
                  <p className="text-sm text-muted-foreground leading-snug">
                    Récupérez votre numéro de ticket dans l'email de confirmation
                  </p>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center text-center flex-1">
                  <div className="w-12 h-12 rounded-full bg-[var(--as-primary)] text-primary-foreground flex items-center justify-center text-xl font-bold mb-3">
                    2
                  </div>
                  <p className="text-sm text-muted-foreground leading-snug">
                    Saisissez-le dans le champ ci-dessus
                  </p>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center text-center flex-1">
                  <div className="w-12 h-12 rounded-full bg-[var(--as-primary)] text-primary-foreground flex items-center justify-center text-xl font-bold mb-3">
                    3
                  </div>
                  <p className="text-sm text-muted-foreground leading-snug">
                    Suivez l'avancement de votre réparation en temps réel
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Input Group */}
        <div className="mb-6 text-start">
          <Label htmlFor="ticketNumber" className="text-base font-light text-foreground mb-[10px] block">
            Numéro du ticket <span className="text-[var(--as-primary)]">*</span>
          </Label>
          <div className="flex gap-4">
                <Input
                    id="ticketNumber"
                    type="text"
                    placeholder="Ex : DR-128-2025"
                    value={ticketNumber}
                    onChange={(e) => setTicketNumber(e.target.value)}
                    className="text-base focus-visible:ring-primary"
                />
                <Button 
                    onClick={handleSearch}
                    className="bg-[var(--as-primary)] hover:bg-[var(--as-primary)]/90 text-primary-foreground hidden md:inline"
                >
                    Rechercher
                </Button>
          </div>
     
          <p className="text-xs text-muted-foreground mt-[16px]">
            Vous avez reçu ce numéro par email après votre demande
          </p>
        </div>

        <Button 
            onClick={handleSearch}
            className="bg-[var(--as-primary)] hover:bg-[var(--as-primary)]/90 text-primary-foreground md:hidden "
        >
            Rechercher
        </Button>
      </div>
    </div>
  );
}

export default Search;
