// themes/newage/AccountProvider.tsx

import React from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import AccountIndex from '../Account/AccountIndex';

import { AccountProvider as ContextAccountProvider } from '@/contexts/AccountContext';

interface AccountProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const AccountProvider: React.FC<AccountProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<ContextAccountProvider>
				<AccountIndex />
			</ContextAccountProvider>
		</StoreThemeProvider>
	);
};
export default AccountProvider;
