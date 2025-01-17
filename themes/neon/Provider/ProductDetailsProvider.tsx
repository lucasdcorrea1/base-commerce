// themes/newage/ProductDetailsProvider.tsx

import React, { ReactNode } from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import ProductDetailsIndex from '../ProductDetails/ProductDetailsIndex';

interface ProductDetailsProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const ProductDetailsProvider: React.FC<ProductDetailsProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<ProductDetailsIndex />
		</StoreThemeProvider>
	);
};

export default ProductDetailsProvider;
