import ButtonSR from "../buttons/ButtonSR";
import AppLogo from "./AppLogo";

export default function AppHeader(){
    return(
        <header className=" h-[80px] bg-white fixed top-0 left-0 z-100 w-full shadow-lg lg:px-[82px] pr-6 flex justify-center">
            <div className="flex justify-between items-center w-full max-w-[1400px]">
                <AppLogo className="h-17 md:h-[70px] w-17 md:[w-100px] ml-4 md:ml-0"/>        
                <ButtonSR className="inline "/>
            </div> 
        </header>
    )
}