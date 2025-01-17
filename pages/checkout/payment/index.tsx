// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import Loading from '@/components/themes/default/Loading';

const PaymentPage: React.FC = () => {
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [PaymentProviderComponent, setPaymentProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getAccountProvider = async () => {
			try {
				const moduleProvider = await import(`@/themes/${theme}/Provider/Checkout/PaymentProvider.tsx`);
				setPaymentProviderComponent(() => moduleProvider.default);
			} catch (error) {
				console.error(`Failed to load PaymentProvider for theme "${theme}"`, error);
				setPaymentProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getAccountProvider();
	}, [theme]);

	if (!PaymentProviderComponent) {
		return <Loading />;
	}
	// Renderiza o componente dinâmico com suporte para children
	return <>{PaymentProviderComponent && <PaymentProviderComponent />}</>;
};

export default PaymentPage;
