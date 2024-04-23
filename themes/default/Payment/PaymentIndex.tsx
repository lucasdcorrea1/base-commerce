import React from 'react';

import { PaymentProvider } from '@/contexts/PaymentContext';
import { AccountAddressProvider } from '@/contexts/AddressContext';
import PaymentIndexPage from '@/components/Cart/Payment/PaymentIndex';

const PaymentIndex = () => {
	return (
		<PaymentProvider>
			<AccountAddressProvider>
				<PaymentIndexPage />
			</AccountAddressProvider>
		</PaymentProvider>
	);
};

export default PaymentIndex;
