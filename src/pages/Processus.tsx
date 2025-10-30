import Footer from "@/components/footer/Footer";
import AppHeader from "@/components/header/AppHeader";
import Diagnostic from "@/components/Repair/Diagnostic/Diagnostic";
import Hero from "@/components/Repair/Hero";
import Rencontrez from "@/components/Repair/Rencontrez/Rencontrez";

export default function Processus () {
    return(
        <>
            <AppHeader/>
            <Hero/>
            <Rencontrez/>
            <Diagnostic/>
            <Footer/>
        </>
        
    )
}