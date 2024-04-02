// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { ProductProvider } from '@/contexts/ProductContext';
import { useTheme } from '@/contexts/ThemeContexts';
import { Button } from '@mui/material';

const ProductPage: React.FC = () => {
	const { toggleTheme } = useTheme();
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [ProductProviderComponent, setProductProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getProductProvider = async () => {
			try {
				const module = await import(`@/themes/${theme}/product/ProductProvider.tsx`);
				setProductProviderComponent(() => module.default);
				// setProductProviderComponent(() => ProductProvider);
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
	// Renderiza o componente dinâmico com suporte para children
	return (
		<ProductProvider>
			<ProductProviderComponent />
			<Button variant="contained" onClick={toggleTheme}>
				{' '}
				alterar tema
			</Button>
		</ProductProvider>
	);
};

export default ProductPage;
