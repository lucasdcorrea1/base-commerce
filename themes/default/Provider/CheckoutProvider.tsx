// themes/newage/CheckoutProvider.tsx

import React from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import CheckoutIndex from '../Checkout/CheckoutIndex';

interface CheckoutProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const CheckoutProvider: React.FC<CheckoutProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<CheckoutIndex />
		</StoreThemeProvider>
	);
};

export default CheckoutProvider;
