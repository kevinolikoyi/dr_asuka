import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import info from "@/components/images/info.png"

export default function SearchCard() {

    /* --- POPUP --- */
// .popup-overlay {
//   position: fixed;
//   inset: 0;
//   background: rgba(0, 0, 0, 0.6);
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   z-index: 1000;
//   animation: fadeIn 0.3s ease;
// }

// .popup-box {
//   background: #fff;
//   border-radius: 12px;
//   max-width: 700px;
//   width: 90%;
//   padding: 2rem 2.5rem;
//   text-align: center;
//   position: relative;
//   animation: slideIn 0.4s ease;
// }

// .popup-close {
//   position: absolute;
//   top: 15px;
//   right: 20px;
//   background: #E31A1D;
//   border: none;
//   color: white;
//   font-size: 18px;
//   border-radius: 50%;
//   width: 28px;
//   height: 28px;
//   cursor: pointer;
// }

// .popup-subtitle {
//   color: #7F7F7F;
//   margin-bottom: 0.3rem;
// }

// .popup-title {
//   color: #E31A1D;
//   font-weight: 700;
//   margin-bottom: 2rem;
//   font-size: 1.8rem;
// }

// .popup-steps {
//   display: flex;
//   justify-content: space-around;
//   gap: 1rem;
//   flex-wrap: wrap;
// }

// .step {
//   width: 150px;
//   text-align: center;
// }

// .step-number {
//   background: #E31A1D;
//   color: white;
//   width: 45px;
//   height: 45px;
//   border-radius: 50%;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   font-size: 20px;
//   font-weight: bold;
//   margin: 0 auto 10px auto;
// }

// .step p {
//   font-size: 13px;
//   color: #7F7F7F;
//   line-height: 1.3;
// }

    return(
        <Card>
            <CardHeader>
                <div className="flex justify-between">
                    <CardTitle>Rechercher votre réparation</CardTitle>
                        <div className="flex items-center gap-[6px]" >
                            <span>Comment ça marche ?</span>
                            <AlertDialog>
                                <AlertDialogTrigger>
                                    <img
                                        src={info}
                                        className="w-[18px] h-[18px]"
                                        alt="Info Dr Asuka"
                                    />
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <div className="font-poppins text-[var(--as-muted)] text-[0.3rem]">Comment ça marche ?</div>
                                    <AlertDialogTitle className="font-poppins"> C’est très simple</AlertDialogTitle>
                                   
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction>Continue</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                                </AlertDialog>
                            
                        </div>
                    </div>
               
            </CardHeader>
            <CardContent>

            </CardContent>
        </Card>
        
    )
}