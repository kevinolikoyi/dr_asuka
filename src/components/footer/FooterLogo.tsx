import Logo from "../images/Logo dr asuka.svg"

export default function FooterLogo({className}:{className?:string}){
    return(
        <img src={Logo} alt="" className={className} />
    )
}