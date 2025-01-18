import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import HomeApi from '@/service/api/HomeApi';
import { HomePage } from '@/models/HomeInterface';
import { Banner } from '@/models/BannerInterface';
import Loading from '@/components/themes/default/Loading';

interface HomeContextType {
	home: HomePage;
	loadingProducts: boolean;
	loadingBanners: boolean;
	fetchHomeData: () => void;
	fetchBanners: () => Promise<Banner[]>;
}

const HomeContext = createContext<HomeContextType | undefined>(undefined);

export const HomeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const company = process.env.NEXT_PUBLIC_SHOP_NAME || 'defaultCompany';

	const [home, setHome] = useState<HomePage>({
		seo: {
			title: '',
			description: '',
			keywords: [],
		},
		components: [],
		shopName: '',
		products: [],
		banners: [],
	});

	const [loading, setLoading] = useState<boolean>(true);
	const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
	const [loadingBanners, setLoadingBanners] = useState<boolean>(true);

	const fetchHomePageStructure = async () => {
		setLoading(true);
		const homePage = await HomeApi.fetchHomePageStructure(company);

		setHome(prevState => ({
			...prevState,
			components: JSON.parse(homePage.templateJsonData),
		}));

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
		setLoadingBanners(false);

		return banners;
	};

	const fetchHomeData = () => {
		fetchHomePageStructure().then(() => {
			fetchProducts();
			// fetchBanners();
		});
	};

	useEffect(() => {
		fetchHomeData();
	}, []);

	useEffect(() => {
		console.log({ home });
	}, [home]);

	if (loading) {
		return <Loading />;
	}
	return (
		<HomeContext.Provider value={{ home, loadingProducts, fetchBanners, loadingBanners, fetchHomeData }}>{children}</HomeContext.Provider>
	);
};

export const useHomeContext = () => {
	const context = useContext(HomeContext);
	if (!context) {
		throw new Error('useHomeContext must be used within a HomeProvider');
	}
	return context;
};
