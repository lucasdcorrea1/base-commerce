// themes/newage/SearchProdiver.tsx

import React from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import SearchIndex from '../Search/SearchIndex';
import { ProductProvider } from '@/contexts/ProductContext';

interface SearchProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const SearchProvider: React.FC<SearchProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<ProductProvider>
				<SearchIndex />
			</ProductProvider>
		</StoreThemeProvider>
	);
};

export default SearchProvider;
