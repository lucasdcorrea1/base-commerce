import React from 'react';

import { PaymentProvider } from '@/contexts/PaymentContext';
import { AccountAddressProvider } from '@/contexts/AddressContext';
import PaymentPage from '@/components/themes/default/Checkout/Payment/PaymentPage';

const PaymentIndex = () => {
	return (
		<PaymentProvider>
			<AccountAddressProvider>
				<PaymentPage />
			</AccountAddressProvider>
		</PaymentProvider>
	);
};

export default PaymentIndex;
