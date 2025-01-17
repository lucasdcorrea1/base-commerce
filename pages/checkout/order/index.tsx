// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import Loading from '@/components/themes/default/Loading';

const OrderPage: React.FC = () => {
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [OrderProviderComponent, setOrderProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getAccountProvider = async () => {
			try {
				const moduleProvider = await import(`@/themes/${theme}/Provider/Checkout/OrderProvider.tsx`);
				setOrderProviderComponent(() => moduleProvider.default);
			} catch (error) {
				console.error(`Failed to load OrderCreated for theme "${theme}"`, error);
				setOrderProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getAccountProvider();
	}, [theme]);

	if (!OrderProviderComponent) {
		return <Loading />;
	}

	return <>{OrderProviderComponent && <OrderProviderComponent />}</>;
};

export default OrderPage;
