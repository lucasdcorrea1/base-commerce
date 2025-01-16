// DynamicApi.ts

import { Component, DynamicComponent } from '@/models/DynamicInterface';

class DynamicApi {
	static async fetchComponents(route: string): Promise<Component[]> {
		const response = await fetch(`http://localhost:4000/getcomponents`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ route }),
		});
		const data = await response.json();

		console.log({ data });
		return data;
	}

	static async loadComponents(route: string): Promise<Component[]> {
		try {
			const component = await this.fetchComponents(route);

			// Return all data together (or handle as needed)
			return component;
		} catch (error) {
			throw new Error('Failed to load components data');
		}
	}
}

export default DynamicApi;
