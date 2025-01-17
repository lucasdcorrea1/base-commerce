import React from 'react';
import HeaderDefault from '@/components/themes/default/HeaderDefault';
import { HeaderProvider } from '@/contexts/HeaderContext';
import { AccountProvider } from '@/contexts/AccountContext';
import { AuthProvider } from '@/contexts/AuthContext';

const Header = () => {
	return (
		<HeaderProvider>
			<AuthProvider>
				<AccountProvider>
					<HeaderDefault />
				</AccountProvider>
			</AuthProvider>
		</HeaderProvider>
	);
};

export default Header;
