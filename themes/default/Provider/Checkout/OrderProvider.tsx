// themes/newage/OrderProvider.tsx

import React from 'react';
import { StoreThemeProvider } from '../ThemeProvider';
import OrderIndex from '../../Checkout/OrderIndex';

interface OrderProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const OrderProvider: React.FC<OrderProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<OrderIndex />
		</StoreThemeProvider>
	);
};

export default OrderProvider;
