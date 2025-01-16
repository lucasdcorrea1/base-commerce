// HeaderApi.ts

import { Header } from '@/models/HeaderInterface';
import { api } from './Api';
class HeaderApi {
	static async fetchMenu(): Promise<Header> {
		const results = await api.get('product/categories');
		const categories = results.data;
		return {
			shopName: 'Loja Exemplo',
			menu: {
				id: 1,
				item: [
					{
						id: 1,
						name: 'Início',
						route: '/',
						subitem: null,
					},
					{
						id: 2,
						name: 'Produtos',
						route: '',
						subitem: [
							...categories.map((category: any) => ({
								id: category.id,
								name: category.name,
								route: `/category/${category.name}`,
								subitem: null,
							})),
							{
								id: 1,
								name: 'Ver tudo',
								route: '/produtos',
								subitem: null,
							},
						],
					},
					{
						id: 3,
						name: 'Política',
						route: '/',
						subitem: null,
					},
				],
			},
		};
	}

	// Example function to demonstrate the loading priority
	static async loadMenuData() {
		try {
			// Load SEO data first due to its priority
			const menu = this.fetchMenu();

			return { menu };
		} catch (error) {
			console.error('Failed to load header menu data:', error);
		}
	}
}

export default HeaderApi;
