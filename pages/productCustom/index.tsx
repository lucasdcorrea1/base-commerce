// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { ProductProvider } from '@/contexts/ProductContext';
import { useThemeContext } from '@/contexts/ThemeContexts';
import { Button } from '@mui/material';

const ProductCustomPage: React.FC = () => {
	const { toggleTheme } = useThemeContext();
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [ProductProviderComponent, setProductProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getProductProvider = async () => {
			try {
				const moduleProvider = await import(`@/themes/${theme}/Provider/ProductCustomProvider.tsx`);
				setProductProviderComponent(() => moduleProvider.default);
				// setProductProviderComponent(() => ProductProvider);
			} catch (error) {
				console.error(`Failed to load ProductProvider for theme "${theme}"`, error);
				setProductProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getProductProvider();
	}, [theme]);

	// if (!ProductProviderComponent) {
	// 	return <div>Carregando provedor de produtos ou componente não encontrado...</div>;
	// }
	// Renderiza o componente dinâmico com suporte para children
	return <ProductProvider>{ProductProviderComponent && <ProductProviderComponent />}</ProductProvider>;
};

export default ProductCustomPage;
