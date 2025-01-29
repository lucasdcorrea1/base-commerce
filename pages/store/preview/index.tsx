// pages/product/index.tsx

import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { PreviewProvider } from '@/contexts/PreviewContext';
import Loading from '@/components/themes/default/Loading';
import { HomeProvider } from '@/contexts/HomeContext';
const PreviewPage: React.FC = () => {
	const context = useContext(ThemeContext);

	const theme = context?.theme;

	const [PreviewProviderComponent, setPreviewProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getPreviewProvider = async () => {
			try {
				const moduleProvider = await import(`@/themes/${theme}/Provider/PreviewProvider.tsx`);
				setPreviewProviderComponent(() => moduleProvider.default);
			} catch (error) {
				console.error(`Failed to load PreviewProvider for theme "${theme}"`, error);
				setPreviewProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getPreviewProvider();
	}, [theme]);

	if (!PreviewProviderComponent) {
		return <Loading />;
	}

	return (
		<PreviewProvider>
			<HomeProvider>
				<PreviewProviderComponent />
			</HomeProvider>
		</PreviewProvider>
	);
};

export default PreviewPage;
