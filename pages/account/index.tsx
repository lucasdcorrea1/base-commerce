// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { AccountProvider } from '@/contexts/AccountContext';
import { getSession } from 'next-auth/react';

export const getServerSideProps = async (context: any) => {
	const session = await getSession(context);

	console.log({ session });
	if (!session) {
		return {
			redirect: {
				destination: '/',
				permanent: false,
			},
		};
	}

	return {
		props: { session }, // Envie a sessão para a página, se necessário
	};
};

const AccountPage: React.FC = () => {
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [AccountProviderComponent, setAccountProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getAccountProvider = async () => {
			try {
				let moduleProvider = await import(`@/themes/${theme}/Provider/AccountProvider.tsx`);
				setAccountProviderComponent(() => moduleProvider.default);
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
