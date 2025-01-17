// themes/newage/ProductCustomProvider.tsx

import React, { ReactNode } from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import ProductDetailsIndex from '../ProductCustom/ProductDetailsIndex';

interface ProductCustomProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const ProductCustomProvider: React.FC<ProductCustomProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<ProductDetailsIndex />
		</StoreThemeProvider>
	);
};

export default ProductCustomProvider;
