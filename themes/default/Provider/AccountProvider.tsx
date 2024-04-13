// themes/newage/AccountProvider.tsx

import React from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import AccountIndex from '../Account/AccountIndex';
import { AccountAddressProvider } from '@/contexts/AccountAddress';

interface AccountProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const AccountProvider: React.FC<AccountProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<AccountAddressProvider>
				<AccountIndex />
			</AccountAddressProvider>
		</StoreThemeProvider>
	);
};
export default AccountProvider;
