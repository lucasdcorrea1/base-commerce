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

type Header = {
	shopName: string;
	menu: Menu;
	user: User;
};

export interface User {
	id: number;
	userName: string;
}

// Interface para definir o formato do contexto
export interface HeaderContextType {
	headers: Header;
	loading: boolean;
	fetchHeaders: () => void;
}

// Criação do contexto de produtos
const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

// Provedor de contexto de produtos
export const HeaderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [headers, setHeaders] = useState<Header>({
		shopName: '',
		menu: {
			id: 0,
			item: [],
		},
		user: {
			id: 0,
			userName: '',
		},
	});
	const [loading, setLoading] = useState<boolean>(false);

	// Função para buscar os produtos (simulada aqui)
	const fetchHeaders = () => {
		setLoading(true);
		// Aqui você faria a requisição real para buscar os produtos
		// Por simplicidade, vamos simular uma requisição com um timeout
		setTimeout(() => {
			setHeaders({
				shopName: 'CodeCrafterrs',
				menu: {
					id: 1,
					item: [
						{
							id: 1,
							itemName: 'Início',
							route: '/',
							subitem: null,
						},
						{
							id: 2,
							itemName: 'Produtos',
							route: '',
							subitem: [
								{
									id: 1,
									itemName: 'Categorias',
									route: '',
									subitem: [
										{
											id: 1,
											itemName: 'Colete',
											route: '/product',
											subitem: [],
										},
									],
								},
								{
									id: 2,
									itemName: 'Best Seller',
									route: '/product',
									subitem: [],
								},
							],
						},
						{
							id: 3,
							itemName: 'Política',
							route: '/',
							subitem: null,
						},
					],
				},
				user: {
					id: 1,
					userName: 'Kaio Felipe',
				},
			});
			setLoading(false);
		}, 1000);
	};

	useEffect(() => {
		fetchHeaders();
	}, []); // Executa apenas uma vez no carregamento inicial

	return <HeaderContext.Provider value={{ headers, loading, fetchHeaders }}>{children}</HeaderContext.Provider>;
};

// Hook personalizado para acessar o contexto de produtos
export const useHeaderContext = () => {
	const context = useContext(HeaderContext);
	if (!context) {
		throw new Error('useHeaderContext must be used within a HeaderProvider');
	}
	return context;
};
