// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { ProductProvider } from '@/contexts/ProductContext';

const HomePage: React.FC = () => {
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [ProductProviderComponent, setProductProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getProductProvider = async () => {
			try {
				const module = await import(`@/themes/${theme}/Provider/HomeProvider.tsx`);
				setProductProviderComponent(() => module.default);
			} catch (error) {
				console.error(`Failed to load ProductProvider for theme "${theme}"`, error);
				setProductProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getProductProvider();
	}, [theme]);

	if (!ProductProviderComponent) {
		return <div>Carregando provedor de produtos ou componente não encontrado...</div>;
	}

	return (
		<ProductProvider>
			<ProductProviderComponent />
		</ProductProvider>
	);
};

export default HomePage;
