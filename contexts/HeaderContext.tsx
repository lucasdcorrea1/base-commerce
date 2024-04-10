import HeaderApi from '@/service/api/HeaderApi';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Interface para definir a estrutura dos dados do produto

export interface Menu {
	id: number;
	item: Item[];
}

export interface Item {
	id: number;
	itemName: string;
	route: string;
	subitem: SubItem[] | null;
}

export interface SubItem {
	id: number;
	itemName: string;
	route: string;
	subitem: SubItem[] | null;
}

export type Header = {
	shopName: string;
	menu: Menu;
};

// Interface para definir o formato do contexto
export interface HeaderContextType {
	headers: Header;
	loading: boolean;
	fetchHeaders: () => void;
}

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

export const HeaderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [headers, setHeaders] = useState<Header>({
		shopName: '',
		menu: {
			id: 0,
			item: [],
		},
	});

	const [loading, setLoading] = useState<boolean>(true);

	const fetchMenu = async () => {
		setLoading(true);

		const homePage = await HeaderApi.fetchMenu();
		setHeaders(homePage);
		setLoading(false);
	};

	const fetchHeaders = () => {
		fetchMenu();
	};

	useEffect(() => {
		fetchHeaders();
	}, []);

	if (loading) {
		return <div>Carregando...</div>;
	}
	return <HeaderContext.Provider value={{ headers, loading, fetchHeaders }}>{children}</HeaderContext.Provider>;
};

export const useHeaderContext = () => {
	const context = useContext(HeaderContext);
	if (!context) {
		throw new Error('useHeaderContext must be used within a HeaderProvider');
	}
	return context;
};
