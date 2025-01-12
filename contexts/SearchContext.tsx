// contexts/SearchContext.ts
import React, { createContext, useContext, useState, useEffect } from 'react';

interface SearchContextType {
	searchTerm: string | null;
	setSearchTerm: (term: string) => void;
	clearSearch: () => void;
	isSearching: boolean;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [searchTerm, setSearchTermState] = useState<string | null>(null);

	const [isSearching, setIsSearching] = useState<boolean>(false);

	useEffect(() => {
		const storedTerm = localStorage.getItem('searchTerm');
		if (storedTerm) {
			setSearchTermState(storedTerm);
		}
	}, []);

	const setSearchTerm = (term: string) => {
		setSearchTermState(term);
		localStorage.setItem('searchTerm', term);
	};

	const clearSearch = () => {
		setSearchTermState(null);
		localStorage.removeItem('searchTerm');
	};

	return (
		<SearchContext.Provider
			value={{
				searchTerm,
				setSearchTerm,
				clearSearch,
				isSearching,
			}}
		>
			{children}
		</SearchContext.Provider>
	);
};

export const useSearchContext = () => {
	const context = useContext(SearchContext);
	if (!context) {
		throw new Error('useSearchContext must be used within a SearchProvider');
	}
	return context;
};
