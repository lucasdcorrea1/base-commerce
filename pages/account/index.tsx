// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { ProductProvider } from '@/contexts/ProductContext';
const AccountPage: React.FC = () => {
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [AccountProviderComponent, setAccountProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getProductProvider = async () => {
			try {
				const module = await import(`@/themes/${theme}/Provider/AccountProvider.tsx`);
				setAccountProviderComponent(() => module.default);
			} catch (error) {
				console.error(`Failed to load ProductProvider for theme "${theme}"`, error);
				setAccountProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getProductProvider();
	}, [theme]);

	// if (!AccountProviderComponent) {
	// 	return <div>Carregando provedor de produtos ou componente não encontrado...</div>;
	// }
	// Renderiza o componente dinâmico com suporte para children
	return <ProductProvider>{AccountProviderComponent && <AccountProviderComponent />}</ProductProvider>;
};

export default AccountPage;
