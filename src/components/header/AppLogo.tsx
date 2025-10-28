import Logo from "@/components/images/Png Header@5x.png"

export default function AppLogo({className}:{className:string}){
    return(
        <a href="/">
            <img src={Logo} alt="" className={className}/>
 
        </a>
    )
}