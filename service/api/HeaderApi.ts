// HeaderApi.ts

import { Header } from '@/models/HeaderInterface';

class HeaderApi {
	static async fetchMenu(): Promise<Header> {
		// Simulação de uma chamada de API para buscar dados do SEO
		return new Promise(resolve => {
			setTimeout(() => {
				resolve({
					shopName: 'Loja Exemplo',
					menu: {
						id: 1,
						item: [
							{
								id: 1,
								itemName: 'Início',
								route: '/',
								subitem: null,
							},
							{
								id: 2,
								itemName: 'Produtos',
								route: '',
								subitem: [
									{
										id: 1,
										itemName: 'Categorias',
										route: '',
										subitem: [
											{
												id: 1,
												itemName: 'Colete',
												route: '/product',
												subitem: [],
											},
										],
									},
									{
										id: 2,
										itemName: 'Best Seller',
										route: '/product',
										subitem: [],
									},
								],
							},
							{
								id: 3,
								itemName: 'Política',
								route: '/',
								subitem: null,
							},
						],
					},
				});
			}, 200); // Simula uma chamada de API assíncrona
		});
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
