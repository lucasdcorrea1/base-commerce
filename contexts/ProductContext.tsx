import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/models/ProductInterface';
import ProductApi from '@/service/api/ProductApi';

interface ProductContextType {
	products: Product[];
	loading: boolean;
	fetchProducts: (page?: number) => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [page, setPage] = useState<number>(1);

	const fetchProducts = async (pageToLoad = page): Promise<void> => {
		setLoading(true);

		try {
			const fetchedProducts = await ProductApi.fetchProducts(pageToLoad);

			if (fetchedProducts) {
				setProducts(prevProducts => [...prevProducts, ...fetchedProducts]);
				setPage(pageToLoad + 1); // Incrementa a página para a próxima requisição
			}
		} catch (error) {
			console.error('Erro ao carregar produtos:', error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		// Carrega a página 1 na inicialização
		fetchProducts(1);
	}, []);

	useEffect(() => {
		fetchProducts();
	}, []);

	return <ProductContext.Provider value={{ products, loading, fetchProducts }}>{children}</ProductContext.Provider>;
};

export const useProductContext = () => {
	const context = useContext(ProductContext);
	if (!context) {
		throw new Error('useProductContext must be used within a ProductProvider');
	}
	return context;
};
