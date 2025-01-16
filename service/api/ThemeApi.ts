// HomeApi.ts

import { Banner } from '@/models/BannerInterface';
import { api } from './Api';

class ThemeApi {
	static async fetchBanners(): Promise<Banner[]> {
		try {
			const response = await api.get('/promotional/banner/active');

			return response.data as Banner[];
		} catch (error) {
			console.error('Failed to register account:', error);
			return [];
		}
	}

	static async fetchTheme(company: string) {
		try {
			const response = await api.get(`/company/${company}`);

			return response.data.data.themeJsonData.toString();
		} catch (error) {
			console.error('Failed  to register account:', error);
			return [];
		}
	}
	// static async loadHomePageData() {
	// 	try {
	// 		// Load SEO data first due to its priority
	// 		const homePage = this.fetchHomePage();
	// 		alert('SEO Data Loaded:');

	// 		// After SEO data, load products and banners in parallel since they are less critical
	// 		const [products, banners] = await Promise.all([this.fetchProducts(), this.fetchBanners()]);

	// 		// Return all data together (or handle as needed)
	// 		return { homePage, products, banners };
	// 		//return { seoData };
	// 	} catch (error) {
	// 		console.error('Failed to load home page data:', error);
	// 	}
	// }
}

export default ThemeApi;
