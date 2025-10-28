import Logo from "../images/Png Footer_1@5x.png"

export default function FooterLogo({className}:{className?:string}){
    return(
        <img src={Logo} alt="" className={className} />
    )
}