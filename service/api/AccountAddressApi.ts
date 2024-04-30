// AccountAddressApi.ts
import { AddressInterface } from '@/models/AddressInterface';
import { Shipping } from '@/models/CartInterface';
class AccountAddressApi {
	static async fetchAddresses(): Promise<AddressInterface[]> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve([
					// {
					// 	id: 1,
					// 	responsabily: 'Kaio Felipe G Lazaro',
					// 	cep: '12345-678',
					// 	address: 'Rua do Endereço',
					// 	number: '123',
					// 	district: 'Bairro',
					// 	complement: 'Complemento',
					// 	city: 'Cidade',
					// 	state: 'Estado',
					// },
					// {
					// 	id: 2,
					// 	responsabily: 'Kaio Felipe G Lazaro',
					// 	cep: '12345-678',
					// 	address: 'Rua do Endereço',
					// 	number: '123',
					// 	district: 'Bairro',
					// 	complement: 'Complemento',
					// 	city: 'Cidade',
					// 	state: 'Estado',
					// },
				]);
			}, 200);
		});
	}

	static async fetchZipcode(zipcode: number): Promise<AddressInterface> {
		const response = await fetch(`https://viacep.com.br/ws/${zipcode}/json/`);
		const data = await response.json();

		const address: AddressInterface = {
			cep: data.cep,
			address: data.logradouro,
			number: '',
			district: data.bairro,
			complement: data.complemento,
			city: data.localidade,
			state: data.uf,
		};

		return address;
	}

	static async fetchShipping(): Promise<Shipping[]> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve([
					{
						id: 1,
						type: 'PAC',
						price: 10,
						shippingTime: 10,
					},
					{
						id: 2,
						type: 'SEDEX',
						price: 20,
						shippingTime: 5,
					},
					{
						id: 2,
						type: 'Motoboy',
						price: 5,
						shippingTime: 1,
					},
				]);
			}, 200);
		});
	}

	// Example function to demonstrate the loading priority
	static async loadAccountAddressData() {
		try {
			// Load SEO data first due to its priority
			const addressess = this.fetchAddresses();

			return { addressess };
		} catch (error) {
			console.error('Failed to load header AccountAddress data:', error);
		}
	}
}

export default AccountAddressApi;
