import React from 'react';

import { CheckoutProvider } from '@/contexts/CheckoutContext';
import AccountPage from '@/components/themes/default/Checkout/Account/AccountPage';
import { AccountAddressProvider } from '@/contexts/AddressContext';

const AccountIndex = () => {
	return (
		<CheckoutProvider>
			<AccountAddressProvider>
				<AccountPage />
			</AccountAddressProvider>
		</CheckoutProvider>
	);
};

export default AccountIndex;
