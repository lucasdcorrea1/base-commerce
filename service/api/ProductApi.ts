// ProductApi.ts

import { Product } from '@/models/ProductInterface';
import { api } from './Api';

class ProductApi {
	static async fetchProducts(): Promise<Product[]> {
		// Simulação de uma chamada de API para buscar dados do SEO
		const {
			data: { items },
		} = await api.get('/product');

		return items;
	}

	// Example function to demonstrate the loading priority
	static async loadProductPageData() {
		try {
			// After SEO data, load products and banners in parallel since they are less critical
			const [products] = await Promise.all([this.fetchProducts()]);

			// Return all data together (or handle as needed)
			return { products };
			//return { seoData };
		} catch (error) {
			console.error('Failed to load products data:', error);
		}
	}
}

export default ProductApi;
