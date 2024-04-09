// HomeApi.ts

import { Menu, User } from '@/contexts/Header/HeaderContext';
import { useState } from 'react';

export type HomePage = {
	menu: Menu;
	seo: SeoData;
	shopName: string;
	user: User;
	products: Product[];
	banners: Banner[];
};

export type SeoData = {
	title: string;
	description: string;
	keywords: string[];
};

export type Product = {
	id: number;
	title: string;
	src: string;
	rating: number;
	price: number;
};

type Banner = {
	id: number;
	imageUrl: string;
	link: string;
};

class HomeApi {
	static async fetchHomePage(): Promise<HomePage> {
		// Simulação de uma chamada de API para buscar dados do SEO
		return new Promise(resolve => {
			setTimeout(() => {
				resolve({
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
					seo: {
						title: 'Home',
						description: 'Descrição da Home',
						keywords: ['Home', 'SEO', 'React'],
					},
					shopName: 'Loja do React',
					user: {
						id: 1,
						userName: 'John Doe',
					},
					products: [],
					banners: [],
				});
			}, 200); // Simula uma chamada de API assíncrona
		});
	}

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
					},
					{
						id: 2,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F1.SilverHighNeckSweater.png&w=384&q=75',
						title: 'Camiseta aconchegante verde',
						price: 299.9,
						rating: 4.5,
					},
					{
						id: 3,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F21.YellowCasualSweater.png&w=384&q=75',
						title: 'Roupa Amarela Casual',
						price: 59.9,
						rating: 4.5,
					},
					{
						id: 4,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
						title: 'Calça Jeans',
						price: 119.9,
						rating: 4.5,
					},
					{
						id: 5,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F19.BlackWhiteSweater.png&w=384&q=75',
						title: 'Camiseta preta e branca',
						price: 99.9,
						rating: 3.5,
					},
					{
						id: 6,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F1.SilverHighNeckSweater.png&w=384&q=75',
						title: 'Camiseta aconchegante verde',
						price: 299.9,
						rating: 4.5,
					},
					{
						id: 7,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F21.YellowCasualSweater.png&w=384&q=75',
						title: 'Roupa Amarela Casual',
						price: 59.9,
						rating: 4.5,
					},
					{
						id: 8,
						src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
						title: 'Calça Jeans',
						price: 119.9,
						rating: 4.5,
					},
				]);
			}, 8000); // Simula uma chamada de API assíncrona
		});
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
			}, 4000); // Simula uma chamada de API assíncrona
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
			// console.log('Products Loaded:', products);
			// console.log('Banners Loaded:', banners);

			// Return all data together (or handle as needed)
			return { homePage, products, banners };
			//return { seoData };
		} catch (error) {
			console.error('Failed to load home page data:', error);
		}
	}
}

export default HomeApi;
