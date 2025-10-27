import Logo from "@/components/images/Logo Svg.svg"

export default function AppLogo({className}:{className:string}){
    return(
        <a href="/">
            <img src={Logo} alt="" className={className}/>
 
        </a>
    )
}