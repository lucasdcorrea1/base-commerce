// service/api/DynamicApi.ts

import { Component } from '@/models/DynamicInterface';
import { api } from './Api';
import axios from 'axios';

class DynamicApi {
	static async fetchPageBySlug(slug: string) {
		// Exemplo de rota que seu backend pode disponibilizar
		const response = await fetch(`https://walrus-app-hpj92.ondigitalocean.app//pages`, {
			method: 'GET',
			headers: {
				'Content-Type': 'application/json',
			},
		});

		if (!response.ok) {
			throw new Error(`Failed to fetch page with slug: ${slug}`);
		}

		// A resposta seria algo como { id, slug, name, components: [...] }
		const pageData = await response.json();
		return pageData;
	}

	static async loadComponentsBySlug(slug: string): Promise<Component[]> {
		// 1) Busca a página
		const pageData = await this.fetchPageBySlug(slug);
		// 2) Extrai o array de componentes
		const components = pageData.components || [];

		// 3) Precisamos converter o "props" que vem em string JSON
		//    para objeto, senão o React não consegue usar { ...props } corretamente.
		//    Precisamos também tratar recursivamente children, se houver.
		const parseComponents = (items: any[]): Component[] => {
			return items.map(item => {
				let parsedProps = {};
				try {
					parsedProps = item.props ? JSON.parse(item.props) : {};
				} catch (err) {
					console.warn('Erro ao fazer parse de props:', err);
				}

				return {
					id: item.id,
					type: item.type,
					theme: item.theme,
					props: parsedProps,
					children: item.children ? parseComponents(item.children) : [],
				};
			});
		};

		const finalComponents = parseComponents(components);
		return finalComponents;
	}

	static async saveTemplate(company: string, template: any, token: string) {
		// Exemplo de rota que seu backend pode disponibilizar
		const {
			data: { data },
		} = await api.get(`/company/${company}`);

		const themeID = data.themeId;

		const response = await axios.put(
			`https://walrus-app-hpj92.ondigitalocean.app/templates/${themeID}`,
			{
				jsonData: template,
			},
			{
				headers: {
					'Content-Type': 'application/json',
					'asaas-access-token': token,
				},
			}
		);
		console.log({ response });

		// if (!response.ok) {
		// 	throw new Error('Failed to save template');
		// }
	}
}

export default DynamicApi;
