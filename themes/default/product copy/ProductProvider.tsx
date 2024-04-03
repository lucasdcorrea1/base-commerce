// themes/newage/ProductProvider.tsx

import React, { ReactNode } from 'react';
import { StoreThemeProvider } from '../Provider/ThemeProvider';
import ProductIndex from './ProductIndex';
StoreThemeProvider;

interface ProductProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const ProductProvider: React.FC<ProductProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<ProductIndex />
		</StoreThemeProvider>
	);
};

export default ProductProvider;
