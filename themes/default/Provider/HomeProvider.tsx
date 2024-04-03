// themes/newage/HomeProvider.tsx

import React, { ReactNode } from 'react';
import { StoreThemeProvider } from '../ThemeProvider';
import HomeIndex from '../Home/HomeIndex';

StoreThemeProvider;

interface HomeProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const HomeProvider: React.FC<HomeProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<HomeIndex />
		</StoreThemeProvider>
	);
};

export default HomeProvider;
