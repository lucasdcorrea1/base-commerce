// @/contexts/ThemeContexts.tsx

import ThemeApi from '@/service/api/ThemeApi';
import React, { createContext, useContext, useState, ReactNode, FunctionComponent, useEffect } from 'react';

interface ThemeContextType {
	theme: string;
	themeJson: string;
	setTheme: (theme: string) => void;
	toggleTheme: () => void;
	fetchTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
interface ThemeProviderProps {
	children: ReactNode;
}

export const ThemeProvider: FunctionComponent<ThemeProviderProps> = ({ children }) => {
	const [theme, setTheme] = useState<string>('neon');
	const [themeJson, setThemeJson] = useState<any>('{}');
	const company = process.env.NEXT_PUBLIC_SHOP_NAME || 'defaultCompany';

	const toggleTheme = () => {
		setTheme(currentTheme => (currentTheme === 'default' ? 'newage' : 'default'));
	};

	const fetchTheme = async () => {
		const response = await ThemeApi.fetchTheme(company);
		const themeName = response.themeName;

		console.log({ company });

		if (company == 'Company One') {
			setTheme('default');
		} else {
			setTheme('neon');
		}
		setThemeJson(response.themeJsonData.toString());
	};

	useEffect(() => {
		fetchTheme();
	}, []);
	const value = { theme, setTheme, toggleTheme, fetchTheme, themeJson };

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useThemeContext = () => {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useTheme must be used within a ThemeProvider');
	}
	return context;
};
