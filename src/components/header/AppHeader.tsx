import ButtonSR from "../buttons/ButtonSR";
import AppLogo from "./AppLogo";

export default function AppHeader(){
    return(
        <header className="flex justify-between items-center h-[80px] bg-white fixed top-0 left-0 z-100 w-full shadow-lg px-[82px]">
            <AppLogo/>
            <ButtonSR/>
        </header>
    )
}