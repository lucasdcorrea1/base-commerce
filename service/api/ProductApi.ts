import { Product } from '@/models/ProductInterface';
import { api } from './Api';

class ProductApi {
	static async fetchProducts(page = 1, limit = 20): Promise<Product[]> {
		try {
			const {
				data: { items },
			} = await api.get('/product', {
				params: { page, limit }, // Envie os parâmetros de paginação
			});

			return items; // Retorne os itens da página atual
		} catch (error) {
			console.error('Erro ao buscar produtos:', error);
			return []; // Retorne uma lista vazia em caso de erro
		}
	}

	static async loadProductPageData() {
		try {
			const [products] = await Promise.all([this.fetchProducts()]);
			return { products };
		} catch (error) {
			console.error('Failed to load products data:', error);
		}
	}
}

export default ProductApi;
