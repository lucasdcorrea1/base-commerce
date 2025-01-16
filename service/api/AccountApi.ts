// service/api/AccountApi.ts
// import { AccountInterface } from '@/interfaces/AccountInterface';

import { RegisterAccountInterface } from '@/models/AccountInterface';
import { AccountInterface } from '@/models/AddressInterface';
import { api } from './Api';
import { signIn } from 'next-auth/react';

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
	// TODO: Implementar a chamada de API para registrar uma nova conta
	registerAccount: async (newAccount: RegisterAccountInterface, setAuth: (token: string, user: any) => void): Promise<void> => {
		try {
			const response = await api.post('/user', {
				...newAccount,
			});

			if (!response) {
				throw new Error('Erro ao registrar conta');
			}

			// Após o registro, faz o login
			const loginResult = await signIn('credentials', {
				email: newAccount.email,
				password: newAccount.password,
				redirect: false, // Evita redirecionamento automático
			});

			if (!loginResult) {
				throw new Error('Erro ao efetuar login após registro');
			}
		} catch (error) {
			console.error('Failed to register account:', error);
			throw error;
		}
	},
};

export default AccountApi;
