import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

import AccountAddressApi from '@/service/api/AccountAddressApi';
import { AddressInterface } from '@/components/Account/Address';

import { useNotification } from './NotificationContext';
import { AccountAddressProvider } from './AddressContext';

export interface AccountContextType {
	addressess: AddressInterface[];
	loading: boolean;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const AccountProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [addressess, setAddressess] = useState<AddressInterface[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const { showAlert } = useNotification();

	const fetchAccountesData = async () => {
		setLoading(true);
		const addressessList = await AccountAddressApi.fetchAddresses();
		setAddressess(addressessList);
		setLoading(false);
	};

	useEffect(() => {
		fetchAccountesData();
	}, []);

	return (
		<AccountContext.Provider value={{ addressess, loading }}>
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
