// themes/newage/HomeProvider.tsx

import React from 'react';
import { StoreThemeProvider } from '../ThemeProvider';
import CartIndex from '../../Checkout/CartIndex';

interface HomeProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const HomeProvider: React.FC<HomeProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<CartIndex />
		</StoreThemeProvider>
	);
};

export default HomeProvider;
