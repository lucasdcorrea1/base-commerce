// themes/newage/PreviewProvider.tsx

import React from 'react';
import { StoreThemeProvider } from './ThemeProvider';
import PreviewIndex from '../Preview/PreviewIndex';

interface PreviewProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const PreviewProvider: React.FC<PreviewProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<PreviewIndex />
		</StoreThemeProvider>
	);
};

export default PreviewProvider;
