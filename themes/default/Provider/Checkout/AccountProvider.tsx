// themes/newage/AccountDetailsProvider.tsx

import React from 'react';
import { StoreThemeProvider } from '../ThemeProvider';
import AccountIndex from '../../Checkout/AccountIndex';

interface AccountDetailsProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const AccountDetailsProvider: React.FC<AccountDetailsProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<AccountIndex />
		</StoreThemeProvider>
	);
};

export default AccountDetailsProvider;
