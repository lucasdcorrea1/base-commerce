// pages/product/index.tsx

import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { HomeProvider } from '@/contexts/HomeContext';

const HomePage: React.FC = () => {
	const context = useContext(ThemeContext);

	const theme = context?.theme;

	const [HomeProviderComponent, setHomeProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getHomeProvider = async () => {
			try {
				const moduleProvider = await import(`@/themes/${theme}/Provider/HomeProvider.tsx`);
				setHomeProviderComponent(() => moduleProvider.default);
			} catch (error) {
				console.error(`Failed to load HomeProvider for theme "${theme}"`, error);
				setHomeProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getHomeProvider();
	}, [theme]);

	if (!HomeProviderComponent) {
		return <div>Carregando provedor home ou componente não encontrado...</div>;
	}

	return (
		<HomeProvider>
			<HomeProviderComponent />
		</HomeProvider>
	);
};

export default HomePage;
