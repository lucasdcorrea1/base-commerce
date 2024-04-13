// service/api/AccountApi.ts
// import { AccountInterface } from '@/interfaces/AccountInterface';

import { AccountInterface } from '@/models/AddressInterface';

const AccountApi = {
	fetchAccount: async (): Promise<AccountInterface> => {
		// Simulação de uma chamada de API

		return new Promise(resolve => {
			setTimeout(() => {
				resolve({
					id: 1,
					name: 'John Doe',
					cpf: '000.000.000-00',
					rg: '00.000.000-0',
					sexo: 'Masculino',
					email: 'john.doe@example.com',
					dataNascimento: '01/01/2000',
					telefone: '1234567890',
					telefoneAdicional: '0987654321',
				});
			}, 200);
		});
	},
	updateAccount: async (account: AccountInterface): Promise<void> => {
		console.log('Updating account:', account);
		// Implementação real de uma chamada de API para atualizar a conta
	},
};

export default AccountApi;
