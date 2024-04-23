// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';

const OrderCreatedPage: React.FC = () => {
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [OrderCreatedProviderComponent, setOrderCreatedProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getAccountProvider = async () => {
			try {
				const module = await import(`@/themes/${theme}/Provider/OrderCreatedProvider.tsx`);
				setOrderCreatedProviderComponent(() => module.default);
			} catch (error) {
				console.error(`Failed to load OrderCreated for theme "${theme}"`, error);
				setOrderCreatedProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getAccountProvider();
	}, [theme]);

	// if (!OrderCreatedProviderComponent) {
	// 	return <div>Carregando provedor de produtos ou componente não encontrado...</div>;
	// }
	// Renderiza o componente dinâmico com suporte para children
	return <>{OrderCreatedProviderComponent && <OrderCreatedProviderComponent />}</>;
};

export default OrderCreatedPage;
