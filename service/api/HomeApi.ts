// HomeApi.ts

import { Banner } from '@/models/BannerInterface';
import { HomePage } from '@/models/HomeInterface';
import { Product } from '@/models/ProductInterface';
import { api } from './Api';

class HomeApi {
	static async fetchHomePage(): Promise<HomePage> {
		// Simulação de uma chamada de API para buscar dados do SEO
		return new Promise(resolve => {
			setTimeout(() => {
				resolve({
					seo: {
						title: 'Home',
						description: 'Descrição da Home',
						keywords: ['Home', 'SEO', 'React'],
					},
					shopName: 'Loja do React',
					products: [],
					banners: [],
				});
			}, 200); // Simula uma chamada de API assíncrona
		});
	}

	static async fetchProducts(): Promise<Product[]> {
		const {
			data: { items },
		} = await api.get('/product');

		return items;
	}

	static async fetchBanners(): Promise<Banner[]> {
		// Simulação de uma chamada de API para buscar dados do SEO
		return new Promise(resolve => {
			setTimeout(() => {
				resolve([
					{
						id: 1,
						imageUrl: 'https://via.placeholder.com/600x200',
						link: 'https://example.com',
					},
				]);
			}, 1000); // Simula uma chamada de API assíncrona
		});
	}

	// Example function to demonstrate the loading priority
	static async loadHomePageData() {
		try {
			// Load SEO data first due to its priority
			const homePage = this.fetchHomePage();
			alert('SEO Data Loaded:');

			// After SEO data, load products and banners in parallel since they are less critical
			const [products, banners] = await Promise.all([this.fetchProducts(), this.fetchBanners()]);

			// Return all data together (or handle as needed)
			return { homePage, products, banners };
			//return { seoData };
		} catch (error) {
			console.error('Failed to load home page data:', error);
		}
	}
}

export default HomeApi;
