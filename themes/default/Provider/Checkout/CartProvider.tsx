// themes/newage/HomeProvider.tsx

import React from 'react';
import { StoreThemeProvider } from '../ThemeProvider';
import CartIndex from '../../Checkout/CartIndex';

interface HomeProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

// export const getServerSideProps = async (context: any) => {
// 	const session = await getSession(context);

// 	if (!session) {
// 		return {
// 			redirect: {
// 				destination: '/',
// 				permanent: false,
// 			},
// 		};
// 	}

// 	return {
// 		props: { session }, // Envie a sessão para a página, se necessário
// 	};
// };

const HomeProvider: React.FC<HomeProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<CartIndex />
		</StoreThemeProvider>
	);
};

export default HomeProvider;
