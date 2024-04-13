import React from 'react';

import { CheckoutProvider } from '@/contexts/CheckoutContext';
import CheckoutPage from '@/components/Cart/Checkout/CheckoutIndex';
import { AccountAddressProvider } from '@/contexts/AddressContext';
import PaymentPage from '@/pages/payment';
import PaymentIndexPage from '@/components/Cart/Payment/PaymentIndex';

const PaymentIndex = () => {
	return (
		<CheckoutProvider>
			<AccountAddressProvider>
				<PaymentIndexPage />
			</AccountAddressProvider>
		</CheckoutProvider>
	);
};

export default PaymentIndex;
