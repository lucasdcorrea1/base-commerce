export interface AccountInterface {
	id?: number;
	name: string;
	cpf: string;
	rg: string;
	sexo: string;
	dataNascimento: string;
	email: string;
	telefone: string;
	telefoneAdicional: string;
}

export interface AddressInterface {
	id?: number;
	responsabily?: string;
	cep: string;
	address: string;
	number: string;
	district: string;
	complement: string;
	city: string;
	state: string;
}

export const initialStateAddressInterface: AddressInterface = {
	id: 0,
	responsabily: '',
	cep: '',
	address: '',
	number: '',
	district: '',
	complement: '',
	city: '',
	state: '',
};
