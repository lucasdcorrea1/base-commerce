import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Interface para definir a estrutura dos dados do produto
export interface Home {
	id: number;
	name: string;
	price: number;
}

// Interface para definir o formato do contexto
export interface HomeContextType {
	homes: Home[];
	loading: boolean;
	fetchHome: () => void;
}

// Criação do contexto de produtos
const HomeContext = createContext<HomeContextType | undefined>(undefined);

// Provedor de contexto de produtos
export const HomeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [homes, setHomes] = useState<Home[]>([]);
	const [loading, setLoading] = useState<boolean>(false);

	// Função para buscar os produtos (simulada aqui)
	const fetchHome = () => {
		setLoading(true);

		setTimeout(() => {
			setHomes([
				{ id: 1, name: 'teste 1', price: 10 },
				{ id: 2, name: 'Produto 2', price: 20 },
				{ id: 3, name: 'Produto 3', price: 30 },
			]);
			setLoading(false);
		}, 1000);
	};

	useEffect(() => {
		fetchHome();
	}, []); // Executa apenas uma vez no carregamento inicial

	return <HomeContext.Provider value={{ homes, loading, fetchHome }}>{children}</HomeContext.Provider>;
};

// Hook personalizado para acessar o contexto de produtos
export const useHomeContext = () => {
	const context = useContext(HomeContext);
	if (!context) {
		throw new Error('useHomeContext must be used within a HomeProvider');
	}
	return context;
};
