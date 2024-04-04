// @/contexts/ThemeContexts.tsx

import React, { createContext, useContext, useState, ReactNode, FunctionComponent } from 'react';
// import { createContext, useContext, useState, ReactNode, FunctionComponent } from 'react';

interface ThemeContextType {
	theme: string;
	setTheme: (theme: string) => void;
	toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
interface ThemeProviderProps {
	children: ReactNode;
}

export const ThemeProvider: FunctionComponent<ThemeProviderProps> = ({ children }) => {
	const [theme, setTheme] = useState<string>('default');

	const toggleTheme = () => {
		setTheme(currentTheme => (currentTheme === 'default' ? 'newage' : 'default'));
	};
	const value = { theme, setTheme, toggleTheme };

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useThemeContext = () => {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useTheme must be used within a ThemeProvider');
	}
	return context;
};
