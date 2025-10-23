import Logo from "../images/LOGO_DR-ASUKA_Plan de travail 1 1.svg"

export default function AppLogo({className}:{className:string}){
    return(
        <img src={Logo} alt="" className={className}/>
    )
}