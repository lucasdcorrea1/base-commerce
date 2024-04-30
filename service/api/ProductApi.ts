// ProductApi.ts

import { Product } from '@/models/ProductInterface';

class ProductApi {
	static async fetchProducts(): Promise<Product[]> {
		// Simulação de uma chamada de API para buscar dados do SEO
		return new Promise(resolve => {
			setTimeout(() => {
				resolve([
					{
						id: 1,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F19.BlackWhiteSweater.png&w=384&q=75',
						title: 'Camiseta preta e branca',
						price: 89.9,
						rating: 3.5,
						description:
							'Camiseta preta e branca com detalhes em cinza, feita de algodão e poliéster. Disponível nos tamanhos P, M, G e GG.',
					},
					{
						id: 2,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F1.SilverHighNeckSweater.png&w=384&q=75',
						title: 'Camiseta aconchegante verde',
						price: 299.9,
						rating: 4.5,
						description:
							'Camiseta aconchegante verde com detalhes em cinza, feita de algodão e poliéster. Disponível nos tamanhos P, M, G e GG.',
					},
					{
						id: 3,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F21.YellowCasualSweater.png&w=384&q=75',
						title: 'Roupa Amarela Casual',
						price: 59.9,
						rating: 4.5,
						description:
							'Camiseta aconchegante verde com detalhes em cinza, feita de algodão e poliéster. Disponível nos tamanhos P, M, G e GG.',
					},
					{
						id: 4,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
						title: 'Calça Jeans',
						price: 119.9,
						rating: 4.5,
						description:
							'Camiseta aconchegante verde com detalhes em cinza, feita de algodão e poliéster. Disponível nos tamanhos P, M, G e GG.',
					},
					{
						id: 5,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F19.BlackWhiteSweater.png&w=384&q=75',
						title: 'Camiseta preta e branca',
						price: 99.9,
						rating: 3.5,
						description:
							'Camiseta aconchegante verde com detalhes em cinza, feita de algodão e poliéster. Disponível nos tamanhos P, M, G e GG.',
					},
					{
						id: 6,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F1.SilverHighNeckSweater.png&w=384&q=75',
						title: 'Camiseta aconchegante verde',
						price: 299.9,
						rating: 4.5,
						description:
							'Camiseta aconchegante verde com detalhes em cinza, feita de algodão e poliéster. Disponível nos tamanhos P, M, G e GG.',
					},
					{
						id: 7,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F21.YellowCasualSweater.png&w=384&q=75',
						title: 'Roupa Amarela Casual',
						price: 59.9,
						rating: 4.5,
						description:
							'Camiseta aconchegante verde com detalhes em cinza, feita de algodão e poliéster. Disponível nos tamanhos P, M, G e GG.',
					},
					{
						id: 8,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
						title: 'Calça Jeans',
						price: 119.9,
						rating: 4.5,
						description:
							'Camiseta aconchegante verde com detalhes em cinza, feita de algodão e poliéster. Disponível nos tamanhos P, M, G e GG.',
					},
				]);
			}, 100); // Simula uma chamada de API assíncrona
		});
	}

	// Example function to demonstrate the loading priority
	static async loadProductPageData() {
		try {
			// After SEO data, load products and banners in parallel since they are less critical
			const [products] = await Promise.all([this.fetchProducts()]);
			// console.log('Products Loaded:', products);
			// console.log('Banners Loaded:', banners);

			// Return all data together (or handle as needed)
			return { products };
			//return { seoData };
		} catch (error) {
			console.error('Failed to load products data:', error);
		}
	}
}

export default ProductApi;
