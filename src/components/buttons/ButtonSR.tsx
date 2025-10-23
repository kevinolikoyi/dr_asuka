import { Button } from "../ui/button";

export default function ButtonSR({className}:{className?:string}){
    return(
        <Button className={`bg-[var(--btn-sr)] hover:bg-[var(--as-primary)] ${className}`}> 
            Suivi de réparation
        </Button>
    )
}    