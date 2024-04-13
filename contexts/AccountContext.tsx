import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import HomeApi, { HomePage } from '@/service/api/HomeApi';

export interface SeoData {
	title: string;
	description: string;
	keywords: string[];
}

export interface Banner {
	id: number;
	imageUrl: string;
	link: string;
}

export interface AccountContextType {
	home: HomePage;
	banners: Banner[];
	loadingProducts: boolean;
	loadingBanners: boolean;
	fetchHomeData: () => void;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const AccountProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [home, setHome] = useState<HomePage>({
		seo: { title: '', description: '', keywords: [] },
		shopName: '',
		products: [],
		banners: [],
	});

	const [banners, setBanners] = useState<Banner[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
	const [loadingBanners, setLoadingBanners] = useState<boolean>(true);

	const fetchHomePage = async () => {
		setLoading(true);
		const homePage = await HomeApi.fetchHomePage();
		setHome(homePage);
		console.log('mandatory ok');
		setLoading(false);
	};
	const fetchProducts = async () => {
		setLoadingProducts(true);
		const products = await HomeApi.fetchProducts();

		setHome(prevState => ({
			...prevState,
			products: products,
		}));
		setLoadingProducts(false);
	};

	const fetchBanners = async () => {
		setLoadingBanners(true);
		const banners = await HomeApi.fetchBanners();
		console.log('banners ok');
		//setBanners(banners);
		setLoadingBanners(false);
	};

	const fetchHomeData = () => {
		fetchHomePage().then(() => {
			fetchProducts();
			fetchBanners();
		});
	};

	useEffect(() => {
		fetchHomeData();
	}, []);

	if (loading) {
		return <div>Carregando...</div>;
	}
	return (
		<AccountContext.Provider value={{ home, banners, loadingProducts, loadingBanners, fetchHomeData }}>{children}</AccountContext.Provider>
	);
};

export const useAccountContext = () => {
	const context = useContext(AccountContext);
	if (!context) {
		throw new Error('useAccountContext must be used within a AccountProvider');
	}
	return context;
};
