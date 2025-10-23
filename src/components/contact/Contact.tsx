import ContactForm from "./ContactForm";
import tel from "@/components/images/Ringing Phone.svg"
import mail from "@/components/images/Email.svg"
import locate from "@/components/images/Home Address.svg"

export default function Contact(){
    return(
       <div className="grid md:grid-cols-2 pb-[103px] justify-center items-center lg:mt-[100px]">
            <div className="flex justify-center p-2">
                <ContactForm/>
            </div>
            <div className="flex items-center justify-center mt-[40px] lg:mt-0">
                <div className="gap-3 text-left  lg:w-[486px] w-[250px]">
                    <div className="text-2xl font-bold mb-[13px] ">
                        Contactez-nous
                    </div>
                    <div className="text-[var(--as-muted)] mb-[38px]">
                        Nous nous engageons à traiter les informations afin de vous contacter et de parler de votre projet.
                    </div>
                    <ul className="space-y-[20px]">
                        <li className="flex items-center gap-2">
                            <img src={tel} alt="" className="w-[35px] h-[35px]" />
                            <span className="uppercase text-md">+229 <span className="uppercase font-bold text-lg   ">01 57 76 96 33</span></span>
                        </li>
                        <li className="flex items-center gap-2">
                            <img src={mail} alt=""  className="w-[35px] h-[35px]" />
                            <span>contact@asworld.tech</span>
                        </li> 
                        <li className="flex items-center gap-2">
                            <img src={locate} alt=""  className="w-[35px] h-[35px]"/>
                            <span>Guinkomey</span>
                        </li>
                    </ul>
                </div>
            </div>
            
       </div>
    )
}