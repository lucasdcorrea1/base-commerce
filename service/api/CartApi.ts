// AccountAddressApi.ts
import { AddressInterface } from '@/models/AddressInterface';

class CartApi {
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
}

export default CartApi;
