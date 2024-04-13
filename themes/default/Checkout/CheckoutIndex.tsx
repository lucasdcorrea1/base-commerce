import React from 'react';

import { CheckoutProvider } from '@/contexts/CheckoutContext';
import CheckoutPage from '@/components/Cart/Checkout/CheckoutIndex';
import { AccountAddressProvider } from '@/contexts/AddressContext';

const CheckoutIndex = () => {
	return (
		<CheckoutProvider>
			<AccountAddressProvider>
				<CheckoutPage />
			</AccountAddressProvider>
		</CheckoutProvider>
	);
};

export default CheckoutIndex;
