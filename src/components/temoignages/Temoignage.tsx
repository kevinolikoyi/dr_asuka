import TemoignageCarousel from "./TemoignageCarousel";

export type Temoignage = {
    profil:string
    titre:string
    nom:string
    citation:string
}

export default function Temoignage() {
   
    return(
        <section className="bg-[var(--as-black)] text-white py-[51px] px-12 flex flex-col items-center mt-12 " id="temoignages">
            <div className="w-full flex flex-col items-center px-4">
                <h2 className="text-2xl md:text-3xl font-medium text-center">
                    Nos clients <span className="text-[var(--as-primary)]">témoignent</span>
                </h2>
                <p className="text-[var(--as-muted)] mt-[13px] text-center">
                    Plus de 1000 clients satisfaits nous font confiance
                </p>
            </div>
            <div className="w-full mt-8 px-2 md:px-8">
                <TemoignageCarousel />
            </div>
        </section>
    )
}
    
