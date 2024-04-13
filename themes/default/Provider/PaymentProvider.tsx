// themes/newage/PaymentProvider.tsx

import React from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import PaymentIndex from '../Payment/PaymentIndex';

interface PaymentProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const PaymentProvider: React.FC<PaymentProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<PaymentIndex />
		</StoreThemeProvider>
	);
};

export default PaymentProvider;
