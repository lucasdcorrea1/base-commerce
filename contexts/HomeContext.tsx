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

export interface HomeContextType {
	home: HomePage;
	banners: Banner[];
	loadingProducts: boolean;
	loadingBanners: boolean;
	fetchHomeData: () => void;
}

const HomeContext = createContext<HomeContextType | undefined>(undefined);

export const HomeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [home, setHome] = useState<HomePage>({
		menu: { id: 0, item: [] },
		seo: { title: '', description: '', keywords: [] },
		shopName: '',
		user: { id: 0, userName: '' },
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
	return <HomeContext.Provider value={{ home, banners, loadingProducts, loadingBanners, fetchHomeData }}>{children}</HomeContext.Provider>;
};

export const useHomeContext = () => {
	const context = useContext(HomeContext);
	if (!context) {
		throw new Error('useHomeContext must be used within a HomeProvider');
	}
	return context;
};
