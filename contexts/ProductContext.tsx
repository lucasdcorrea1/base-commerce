// /context/ProductContext.tsx
import { Product } from '@/models/ProductInterface';
import ProductApi from '@/service/api/ProductApi';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Interface para definir a estrutura dos dados do produto

// Interface para definir o formato do contexto
interface ProductContextType {
	products: Product[];
	loading: boolean;
	fetchProducts: () => void;
}

// Criação do contexto de produtos
const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [products, setProducts] = useState<Product[]>([
		{
			id: 0,
			name: '',
			images: [{ isMain: false, url: '' }],
			rating: 0,
			price: 0,
			description: '',
		},
	]);

	const [loading, setLoading] = useState<boolean>(true);

	const fetchHomePage = async () => {
		setLoading(true);
		const fetchedProducts = await ProductApi.fetchProducts();

		if (fetchedProducts) {
			setProducts(fetchedProducts);
		}
		setLoading(false);
	};

	const fetchProducts = () => {
		fetchHomePage().then(() => {});
	};

	useEffect(() => {
		fetchProducts();
	}, []);

	if (loading) {
		return <div>Carregando...</div>;
	}
	return <ProductContext.Provider value={{ loading, products, fetchProducts }}>{children}</ProductContext.Provider>;
};

export const useProductContext = () => {
	const context = useContext(ProductContext);
	if (!context) {
		throw new Error('useHomeContext must be used within a ProductProvider');
	}
	return context;
};
