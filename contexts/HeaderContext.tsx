import { Header } from '@/models/HeaderInterface';
import HeaderApi from '@/service/api/HeaderApi';
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

// Interface para definir o formato do contexto
interface HeaderContextType {
	headers: Header;
	loading: boolean;
	handleSetLoginModal: (redirect: string | null, open: boolean) => void;
	loginModalCallbackUrl: string | null;
	loginModal: boolean;
	fetchHeaders: () => void;
}

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);
interface SessionCache {
	headers: Header | null;
}

let sessionCache: SessionCache = {
	headers: null,
};

export const HeaderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [headers, setHeaders] = useState<Header>({ shopName: '', menu: { id: 0, item: [] } });
	const [loading, setLoading] = useState<boolean>(false);
	const [loginModal, setLoginModal] = useState<boolean>(false);
	const [loginModalCallbackUrl, setLoginModalCallbackUrl] = useState<string | null>(null);

	const fetchHeaders = useCallback(async () => {
		if (sessionCache.headers) {
			setHeaders(sessionCache.headers);
			setLoading(false);
			return;
		}

		try {
			setLoading(true);
			const fetchedHeaders = await HeaderApi.fetchMenu();
			sessionCache.headers = fetchedHeaders;
			setHeaders(fetchedHeaders);
		} catch (error) {
			console.error('Failed to fetch headers:', error);
		} finally {
			setLoading(false);
		}
	}, []);

	const handleSetLoginModal = (redirect: string | null, open: boolean) => {
		setLoading(true);
		setLoginModal(open);
		setLoginModalCallbackUrl(redirect);
		// console.log(redirect);

		setLoading(false);
	};

	useEffect(() => {
		fetchHeaders();
	}, [fetchHeaders]);

	return (
		<HeaderContext.Provider value={{ headers, loginModalCallbackUrl, handleSetLoginModal, loginModal, loading, fetchHeaders }}>
			{children}
		</HeaderContext.Provider>
	);
};

export const useHeaderContext = () => {
	const context = useContext(HeaderContext);
	if (!context) {
		throw new Error('useHeaderContext must be used within a HeaderProvider');
	}
	return context;
};
