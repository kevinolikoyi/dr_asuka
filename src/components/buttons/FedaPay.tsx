import { Component } from 'react';
import { FedaCheckoutButton } from 'fedapay-reactjs';
import FedaPayLogo from "@/components/images/Logo-Fedapay-light-resize_ub1uhn.png";

type FedaPayProps = {
  amount?: number;
  description?: string;
};

declare global {
  interface Window {
    FedaPay?: {
      DIALOG_DISMISSED: string;
      [key: string]: unknown; // au cas où d'autres propriétés existent
    };
  }
}

interface Transaction {
  id?: number;
  amount?: number;
  currency?: string;
  status?: string;
  [key: string]: unknown;
}

interface FedaPayResponse {
  reason: string;
  transaction?: Transaction;
}
export default class FedaPay extends Component<FedaPayProps> {
  PUBLIC_KEY = 'pk_sandbox_Qj9ZRla_JPsAuGsmxq37iZ9Z';

  render() {
    // ✅ On récupère les props passés au composant
    const { amount = 100, description = 'Airtime' } = this.props;

    const checkoutButtonOptions = {
      public_key: this.PUBLIC_KEY,
      transaction: {
        amount,          // ✅ utilisation du prop
        description       // ✅ utilisation du prop
      },
      currency: {
        iso: 'XOF'
      },
      button: {
        class: 'btn btn-primary',
        text: `<img src=${FedaPayLogo} alt="" class="w-[100px] py-6" />`
      },
      onComplete(resp:FedaPayResponse) {
        const FedaPay = window['FedaPay'];
        if (resp.reason === FedaPay?.DIALOG_DISMISSED) {
          alert('Vous avez fermé la boite de dialogue');
        } else {
          alert('Transaction terminée: ' + resp.reason);

          if(resp.transaction?.status==='approved'){
            alert('Paiement effectué avec succès ! Transaction ID: ' + resp.transaction.id);
          }
        }

        console.log(resp);
      }
    };

    return (
      <div>
        <FedaCheckoutButton options={checkoutButtonOptions} />
      </div>
    );
  }
}
