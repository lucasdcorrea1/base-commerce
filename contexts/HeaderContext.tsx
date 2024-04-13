import { Header } from '@/models/HeaderInterface';
import HeaderApi from '@/service/api/HeaderApi';
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

// Interface para definir o formato do contexto
interface HeaderContextType {
	headers: Header;
	loading: boolean;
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
	const [loading, setLoading] = useState(true);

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

	useEffect(() => {
		fetchHeaders();
	}, [fetchHeaders]);

	return <HeaderContext.Provider value={{ headers, loading, fetchHeaders }}>{children}</HeaderContext.Provider>;
};

export const useHeaderContext = () => {
	const context = useContext(HeaderContext);
	if (!context) {
		throw new Error('useHeaderContext must be used within a HeaderProvider');
	}
	return context;
};
