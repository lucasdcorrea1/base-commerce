// ProductContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Category, Product } from '@/models/ProductInterface';
import ProductApi from '@/service/api/ProductApi';

interface FetchProductsParams {
	categoryName?: string;
	minPrice?: number;
	maxPrice?: number;
	search?: string;
	page?: number;
}

interface ProductContextType {
	products: Product[];
	categories: Category[];
	loading: boolean;
	fetchProducts: (filters?: FetchProductsParams) => Promise<void>;
	fetchCategories: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [products, setProducts] = useState<Product[]>([]);
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	// Buscando produtos com filtros
	const fetchProducts = async (filters?: FetchProductsParams): Promise<void> => {
		setLoading(true);
		try {
			// Exemplo: se não passar page, default = 1
			const page = filters?.page || 1;

			// Chamando API com { ...filters, page }
			const fetched = await ProductApi.fetchProducts({
				...filters,
				page,
			});
			// Se quiser paginar incrementalmente, faça merges.
			// Se quiser sobrescrever, basta setar diretamente:
			setProducts(fetched || []);
		} catch (error) {
			console.error('Erro ao carregar produtos:', error);
		} finally {
			setLoading(false);
		}
	};

	// Buscando categorias
	const fetchCategories = async () => {
		setLoading(true);
		try {
			const cat = await ProductApi.fetchCategories();
			setCategories(cat);
		} catch (error) {
			console.error('Erro ao carregar categorias:', error);
		} finally {
			setLoading(false);
		}
	};

	// Carrega produtos e categorias na primeira montagem
	useEffect(() => {
		// Exemplo: buscar produtos sem filtro e depois buscar categorias
		// fetchProducts();
		// fetchCategories();
	}, []);

	return (
		<ProductContext.Provider
			value={{
				products,
				categories,
				loading,
				fetchProducts,
				fetchCategories,
			}}
		>
			{children}
		</ProductContext.Provider>
	);
};

export const useProductContext = () => {
	const context = useContext(ProductContext);
	if (!context) {
		throw new Error('useProductContext must be used within a ProductProvider');
	}
	return context;
};
