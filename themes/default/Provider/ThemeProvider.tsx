// themes/florzinha-1/ThemeProvider.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ThemeProvider as MUIThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import MuiButton from '@/components/Button';
import Header from '../Header';

type Theme = 'dark' | 'light';

type StoreThemeContextType = {
	theme: Theme;
	toggleTheme: () => void;
};

const StoreThemeContext = createContext<StoreThemeContextType | undefined>(undefined);

interface StoreThemeProviderProps {
	children: ReactNode;
}

export const StoreThemeProvider: React.FC<StoreThemeProviderProps> = ({ children }) => {
	const [theme, setTheme] = useState<Theme>('light');

	const toggleTheme = () => {
		setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
	};

	// Criar um tema MUI com base no estado do tema atual
	const muiTheme = createTheme({
		palette: {
			mode: theme,
			// background: {
			// default: '#ff00ee',
			// },
		},

		// Você pode expandir o tema com mais customizações aqui
	});

	return (
		<StoreThemeContext.Provider value={{ theme, toggleTheme }}>
			<MUIThemeProvider theme={muiTheme}>
			<Header />
				<CssBaseline />
				{children}
				<MuiButton onClick={toggleTheme}>Mudar tema</MuiButton>
			</MUIThemeProvider>
		</StoreThemeContext.Provider>
	);
};

export const useStoreTheme = () => {
	const context = useContext(StoreThemeContext);
	if (!context) {
		throw new Error('useStoreTheme must be used within a StoreThemeProvider');
	}
	return context;
};
