import ContactForm from "./ContactForm";
import pancarte from "@/components/images/Pancarte.png"

export default function Contact(){
    return(
        <div className="flex flex-col items-center" id="contact">
            <div className="lg:max-w-[486px] max-w-[339px]">
                 <div className="text-3xl font-bold mb-[13px] ">
                    Contactez-nous
                </div>
                <div className="text-[var(--as-muted)] mb-[38px]">
                    Nous nous engageons à traiter les informations afin de vous contacter et de parler de votre projet.
                </div>
            </div>
               
              <div className="grid md:grid-cols-2 pb-[103px] justify-center items-center lg:mt-[100px]">
                
                    <div className="flex justify-center p-2">
                        <ContactForm/>
                    </div>
                    <div className="flex items-center justify-center mt-[40px] lg:mt-0">
                     <div className="relative w-[350px] h-[350px] lg:w-[500px] lg:h-[500px] mb-70 mt-30 lg:mt-0">
                        <div className="bg-[#eaeaea] w-[350px] h-[350px] lg:w-[500px] lg:h-[500px]  rounded-full absolute -top-15 left-0 z-0"></div>
                        <img 
                            src={pancarte} 
                            alt="pancarte" 
                            className="absolute top-0 left-1/2 -translate-x-1/2 z-20 lg:h-200" 
                        />
                    </div>

                    </div>
                    
            </div>
        </div>
     
    )
}