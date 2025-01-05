// contexts/AccountContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AccountApi from '@/service/api/AccountApi'; // Ajuste conforme o caminho correto do seu API service
// Ajuste conforme o caminho correto da sua interface
import { useNotification } from './NotificationContext';
import { AccountAddressProvider } from './AddressContext';
import { AccountInterface } from '@/models/AddressInterface';
import { RegisterAccountInterface } from '@/models/AccountInterface';

interface AccountContextType {
	account: AccountInterface | null;
	loading: boolean;
	fetchAccountData: () => Promise<void>;
	registerAccount: (newAccount: RegisterAccountInterface, setAuth: (token: string, user: any) => void) => Promise<void>;
	updateAccountData: (account: AccountInterface) => Promise<void>;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const AccountProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [account, setAccount] = useState<AccountInterface>({
		name: '',
		cpf: '',
		rg: '',
		sexo: '',
		dataNascimento: '',
		email: '',
		telefone: '',
		telefoneAdicional: '',
	});
	const [loading, setLoading] = useState<boolean>(true);
	const { showAlert } = useNotification();

	const fetchAccountData = async () => {
		setLoading(true);
		try {
			const accountData = await AccountApi.fetchAccount();
			setAccount(accountData);
			setLoading(false);
		} catch (error) {
			setLoading(false);
			showAlert('Erro ao buscar dados da conta.', 'error');
			console.error('Failed to fetch account data:', error);
		}
	};

	const updateAccountData = async (updatedAccount: AccountInterface) => {
		setLoading(true);
		try {
			await AccountApi.updateAccount(updatedAccount);
			setAccount(updatedAccount);
			showAlert('Dados da conta atualizados com sucesso!', 'success');
		} catch (error) {
			showAlert('Erro ao atualizar dados da conta.', 'error');
			console.error('Failed to update account data:', error);
		} finally {
			setLoading(false);
		}
	};

	const registerAccount = async (newAccount: RegisterAccountInterface, setAuth: (token: string, user: any) => void) => {
		setLoading(true);

		try {
			await AccountApi.registerAccount(
				{
					name: newAccount.name,
					cpfCnpj: newAccount.cpfCnpj, // Mapeando o campo `cpf` para `cpfCnpj`
					email: newAccount.email,
					password: newAccount.password,
				},
				setAuth
			);
			showAlert('Conta registrada com sucesso! Faça login para continuar.', 'success');
		} catch (error) {
			showAlert('Erro ao registrar conta.', 'error');
			console.error('Failed to register account:', error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchAccountData();
	}, []);

	return (
		<AccountContext.Provider value={{ account, loading, fetchAccountData, updateAccountData, registerAccount }}>
			<AccountAddressProvider>{children}</AccountAddressProvider>
		</AccountContext.Provider>
	);
};

export const useAccountContext = () => {
	const context = useContext(AccountContext);
	if (!context) {
		throw new Error('useAccountContext must be used within a AccountProvider');
	}
	return context;
};
