import ButtonSR from "../buttons/ButtonSR";
import AppLogo from "./AppLogo";

export default function AppHeader(){
    return(
        <header className="flex justify-between items-center h-[80px] bg-white fixed top-0 left-0 z-100 w-full shadow-lg lg:px-[82px] pr-6">
            <AppLogo className="h-33 md:h-auto w-33 md:w-auto"/>        
            <ButtonSR className="inline "/>
           
        </header>
    )
}