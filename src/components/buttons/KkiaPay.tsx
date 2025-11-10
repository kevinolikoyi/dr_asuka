'use client'
import { useKKiaPay } from 'kkiapay-react';
import  KkiaPayLogo from "@/components/images/kkiapay.svg"


export default function KkiaPay({prix}:{prix:number}) {
  const { openKkiapayWidget } = useKKiaPay();

  function open() {
    openKkiapayWidget({
      amount: prix,
      api_key: "883ef8c4877cdecf7d4326d11bc7acaf84152c6c",
      sandbox: false,
      email: "randomgail@gmail.com",
      phone: "97000000",
    });
  }

  return <button onClick={open}>
    <img src={KkiaPayLogo} alt="" className='w-[100px] py-6'/>
  </button>;
}