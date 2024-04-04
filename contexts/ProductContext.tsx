// /context/ProductContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Interface para definir a estrutura dos dados do produto
export interface Product {
	id: number;
	name: string;
	price: number;
}

// Interface para definir o formato do contexto
export interface ProductContextType {
	products: Product[];
	loading: boolean;
	fetchProducts: () => void;
}

// Criação do contexto de produtos
const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Provedor de contexto de produtos
export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState<boolean>(false);

	// Função para buscar os produtos (simulada aqui)
	const fetchProducts = () => {
		setLoading(true);
		// Aqui você faria a requisição real para buscar os produtos
		// Por simplicidade, vamos simular uma requisição com um timeout
		setTimeout(() => {
			setProducts([
				{ id: 1, name: 'teste 1', price: 10 },
				{ id: 2, name: 'Produto 2', price: 20 },
				{ id: 3, name: 'Produto 3', price: 30 },
			]);
			setLoading(false);
		}, 10000);
	};

	useEffect(() => {
		fetchProducts();
	}, []); // Executa apenas uma vez no carregamento inicial

	return <ProductContext.Provider value={{ products, loading, fetchProducts }}>{children}</ProductContext.Provider>;
};

// Hook personalizado para acessar o contexto de produtos
export const useProductContext = () => {
	const context = useContext(ProductContext);
	if (!context) {
		throw new Error('useProductContext must be used within a ProductProvider');
	}
	return context;
};
