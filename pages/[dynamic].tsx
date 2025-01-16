// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';

import { useThemeContext } from '@/contexts/ThemeContexts';
// import { DynamicProvider } from '@/contexts/DynamicContext';

const DynamicPage: React.FC = () => {
	const { toggleTheme } = useThemeContext();
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [DynamicProviderComponent, setDynamicProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getProductProvider = async () => {
			try {
				const moduleProvider = await import(`@/themes/${theme}/Provider/DynamicProvider.tsx`);
				setDynamicProviderComponent(() => moduleProvider.default);
				// setDynamicProviderComponent(() => ProductProvider);
			} catch (error) {
				console.error(`Failed to load ProductProvider for theme "${theme}"`, error);
				setDynamicProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getProductProvider();
	}, [theme]);

	// if (!dynamicProviderComponent) {
	// 	return <div>Carregando provedor de produtos ou componente não encontrado...</div>;
	// }
	// Renderiza o componente dinâmico com suporte para children
	return <>{DynamicProviderComponent && <DynamicProviderComponent />}</>;
};

export default DynamicPage;
