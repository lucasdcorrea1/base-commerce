// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { AccountProvider } from '@/contexts/AccountContext';
const AccountPage: React.FC = () => {
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [AccountProviderComponent, setAccountProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getAccountProvider = async () => {
			try {
				const module = await import(`@/themes/${theme}/Provider/AccountProvider.tsx`);
				setAccountProviderComponent(() => module.default);
			} catch (error) {
				console.error(`Failed to load AccountProvider for theme "${theme}"`, error);
				setAccountProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getAccountProvider();
	}, [theme]);

	// if (!AccountProviderComponent) {
	// 	return <div>Carregando provedor de produtos ou componente não encontrado...</div>;
	// }
	// Renderiza o componente dinâmico com suporte para children
	return <AccountProvider>{AccountProviderComponent && <AccountProviderComponent />}</AccountProvider>;
};

export default AccountPage;
