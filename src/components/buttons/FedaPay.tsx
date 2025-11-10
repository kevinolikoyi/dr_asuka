import React, { Component } from 'react';
import { FedaCheckoutButton } from 'fedapay-reactjs';
import FedaPayLogo from "@/components/images/Logo-Fedapay-light-resize_ub1uhn.png";

type FedaPayProps = {
  amount?: number;
  description?: string;
};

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
      onComplete(resp) {
        const FedaPay = window['FedaPay'];
        if (resp.reason === FedaPay.DIALOG_DISMISSED) {
          alert('Vous avez fermé la boite de dialogue');
        } else {
          alert('Transaction terminée: ' + resp.reason);
        }

        console.log(resp.transaction);
      }
    };

    return (
      <div>
        <FedaCheckoutButton options={checkoutButtonOptions} />
      </div>
    );
  }
}
