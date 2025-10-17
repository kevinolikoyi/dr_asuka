import Logo from "../images/Logo original 1.svg"

export default function FooterLogo({className}:{className?:string}){
    return(
        <img src={Logo} alt="" className={className} />
    )
}