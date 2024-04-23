// themes/newage/OrderCreatedProvider.tsx

import React from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import OrderCreatedIndex from '../OrderCreated/OrderCreatedIndex';

interface OrderCreatedProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const OrderCreatedProvider: React.FC<OrderCreatedProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<OrderCreatedIndex />
		</StoreThemeProvider>
	);
};

export default OrderCreatedProvider;
