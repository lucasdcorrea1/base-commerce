import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

import AccountAddressApi from '@/service/api/AccountAddressApi';
import { AddressInterface } from '@/components/Account/Address';

import { stringToNumber } from '@/utils/typeof';

import { useNotification } from './NotificationContext';

export interface SeoData {
	title: string;
	description: string;
	keywords: string[];
}

export interface Banner {
	id: number;
	imageUrl: string;
	link: string;
}

export interface AccountAddressContextType {
	addressess: AddressInterface[];
	loading: boolean;
	fetchZipcode: (zipcode: string) => Promise<AddressInterface>;
	addAddress: (address: AddressInterface) => void;
	updateAddress: (id: number, updatedAddress: AddressInterface) => void;
	removeAddress: (id: number) => void;
}

const AccountAddressContext = createContext<AccountAddressContextType | undefined>(undefined);

export const AccountAddressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [addressess, setAddressess] = useState<AddressInterface[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const { showAlert } = useNotification();

	const fetchAccountAddressesData = async () => {
		setLoading(true);
		const addressessList = await AccountAddressApi.fetchAddresses();
		setAddressess(addressessList);
		setLoading(false);
	};

	const fetchZipcode = async (zipcode: string) => {
		setLoading(true);
		const zipcodeClean = stringToNumber(zipcode);
		const address = await AccountAddressApi.fetchZipcode(zipcodeClean);
		setLoading(false);
		return address;
	};

	const addAddress = (address: AddressInterface) => {
		const newAddress = { ...address, id: addressess.length + 1 };
		setAddressess(prevItems => {
			return [...prevItems, newAddress];
		});

		showAlert(`Endereço salvo com sucesso!`, 'success');
	};

	const updateAddress = (id: number, updatedAddress: AddressInterface) => {
		setAddressess(prev => prev.map(addr => (addr.id === id ? { ...addr, ...updatedAddress } : addr)));

		showAlert(`Endereço atualizado com sucesso!`, 'success');
	};

	const removeAddress = (id: number) => {
		setAddressess(prev => prev.filter(addr => addr.id !== id));

		showAlert(`Endereço removido com sucesso!`, 'success');
	};
	useEffect(() => {
		fetchAccountAddressesData();
	}, []);

	return (
		<AccountAddressContext.Provider value={{ addressess, loading, fetchZipcode, addAddress, updateAddress, removeAddress }}>
			{children}
		</AccountAddressContext.Provider>
	);
};

export const useAccountAddressContext = () => {
	const context = useContext(AccountAddressContext);
	if (!context) {
		throw new Error('useAccountAddressContext must be used within a AccountAddressProvider');
	}
	return context;
};
