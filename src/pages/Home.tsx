import Astuces from "@/components/astuces/Astuces";
import CarouselApp from "@/components/carousel/Carousel";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import AppHeader from "@/components/header/AppHeader";
import Pourquoi from "@/components/pourquoi/Pourquoi";
import Services from "@/components/services/Services";
import Solution from "@/components/solutions/Solution";
import Temoignage from "@/components/temoignages/Temoignage";

export default function Home(){
    return(
    <>
        <AppHeader/>
        <CarouselApp/>
        <Services/>
        <Pourquoi/>
        <Temoignage/>
        <Solution/>
        <Astuces/>
        <Contact/>
        <Footer/>
    </>
    )
}