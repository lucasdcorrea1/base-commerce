import React from 'react';
import HeaderDefault from '@/components/HeaderDefault';
import { HeaderProvider } from '@/contexts/HeaderContext';

const Header = () => {
	return (
		<HeaderProvider>
			<HeaderDefault />
		</HeaderProvider>
	);
};

export default Header;
