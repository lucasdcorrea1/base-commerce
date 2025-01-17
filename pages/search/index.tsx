// pages/search/index.tsx

import React, { useEffect, useState, useContext } from 'react';
import { getSession } from 'next-auth/react';
import Loading from '@/components/themes/default/Loading'; // Ajuste o caminho do seu componente de loading

import { ThemeContext } from '@/contexts/ThemeContexts';
import { SearchProvider } from '@/contexts/SearchContext'; // Nosso SearchContext global

const SearchPage: React.FC = () => {
	const themeContext = useContext(ThemeContext);
	const currentTheme = themeContext?.theme;

	const [SearchProviderComponent, setSearchProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const loadDynamicProvider = async () => {
			if (!currentTheme) return;
			try {
				const moduleProvider = await import(`@/themes/${currentTheme}/Provider/SearchProvider.tsx`);
				setSearchProviderComponent(() => moduleProvider.default);
			} catch (error) {
				console.error(`Failed to load SearchProvider for theme "${currentTheme}"`, error);
				setSearchProviderComponent(null);
			}
		};

		loadDynamicProvider();
	}, [currentTheme]);

	if (!SearchProviderComponent) {
		return <Loading />;
	}

	return (
		<SearchProvider>
			<SearchProviderComponent />
		</SearchProvider>
	);
};

export default SearchPage;
