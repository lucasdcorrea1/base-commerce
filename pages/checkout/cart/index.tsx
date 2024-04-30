// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { getSession } from 'next-auth/react';

export const getServerSideProps = async (context: any) => {
	const session = await getSession(context);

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

const CartPage: React.FC = () => {
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [CartProviderComponent, setCartProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getAccountProvider = async () => {
			try {
				const moduleProvider = await import(`@/themes/${theme}/Provider/Checkout/CartProvider.tsx`);
				setCartProviderComponent(() => moduleProvider.default);
			} catch (error) {
				console.error(`Failed to load AccountProvider for theme "${theme}"`, error);
				setCartProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getAccountProvider();
	}, [theme]);

	// if (!CartProviderComponent) {
	// 	return <div>Carregando provedor de produtos ou componente não encontrado...</div>;
	// }
	// Renderiza o componente dinâmico com suporte para children
	return <>{CartProviderComponent && <CartProviderComponent />}</>;
};

export default CartPage;
