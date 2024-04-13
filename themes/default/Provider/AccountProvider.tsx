// themes/newage/AccountProvider.tsx

import React, { ReactNode } from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import AccountIndex from '../Account/AccountIndex';

interface AccountProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const AccountProvider: React.FC<AccountProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<AccountIndex />
		</StoreThemeProvider>
	);
};

export default AccountProvider;
