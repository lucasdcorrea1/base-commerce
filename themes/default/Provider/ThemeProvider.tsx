// themes/florzinha-1/ThemeProvider.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import MuiButton from '@/components/Button';
import Header from '../Header';
// import { MuiThemeProvider } from '@mui/system';

type Theme = 'dark' | 'light';

type StoreThemeContextType = {
	theme: Theme;
	toggleTheme: (theme: Theme) => void;
};

const StoreThemeContext = createContext<StoreThemeContextType | undefined>(undefined);

interface StoreThemeProviderProps {
	children: ReactNode;
}

export const StoreThemeProvider: React.FC<StoreThemeProviderProps> = ({ children }) => {
	const [themeName, setThemeName] = useState<Theme>('light');

	const toggleTheme = (theme: Theme) => {
		setThemeName(theme);
	};

	const lightTheme = createTheme({
		palette: {
			mode: 'light',
			primary: {
				main: '#556cd6', // Uma cor azul suave para o tema claro
			},
			secondary: {
				main: '#19857b', // Uma cor verde azulado para o tema claro
			},
			error: {
				main: '#ff1744',
			},
			background: {
				default: '#f0f2f5', // Um cinza muito claro para o fundo no tema claro
				paper: '#ffffff',
			},
		},
		typography: {
			fontFamily: [
				'-apple-system',
				'BlinkMacSystemFont',
				'"Segoe UI"',
				'Roboto',
				'"Helvetica Neue"',
				'Arial',
				'sans-serif',
				'"Apple Color Emoji"',
				'"Segoe UI Emoji"',
				'"Segoe UI Symbol"',
			].join(','),
			h1: {
				fontSize: '2.25rem',
				fontWeight: 500,
			},
			h2: {
				fontSize: '2rem',
				fontWeight: 500,
			},
			// Definições adicionais para h3, h4, body1, body2, etc., conforme necessário
		},
	});

	const darkTheme = createTheme({
		palette: {
			mode: 'dark',
			primary: {
				main: '#78909c', // Um azul acinzentado mais suave para o tema escuro
			},
			secondary: {
				main: '#80cbc4', // Uma cor turquesa suave para contraste no tema escuro
			},
			error: {
				main: '#ff5252',
			},
			background: {
				default: '#303030', // Um fundo escuro profundo
				paper: '#424242',
			},
		},
		typography: {
			fontFamily: [
				'-apple-system',
				'BlinkMacSystemFont',
				'"Segoe UI"',
				'Roboto',
				'"Helvetica Neue"',
				'Arial',
				'sans-serif',
				'"Apple Color Emoji"',
				'"Segoe UI Emoji"',
				'"Segoe UI Symbol"',
			].join(','),
			h1: {
				fontSize: '2.25rem',
				fontWeight: 500,
				color: '#fff', // Texto claro para o tema escuro
			},
			h2: {
				fontSize: '2rem',
				fontWeight: 500,
				color: '#fff', // Mantém o texto visível e legível
			},
			// Ajuste adicional de estilos para garantir legibilidade e contraste
		},
	});
	const theme = themeName === 'light' ? lightTheme : darkTheme;

	return (
		<StoreThemeContext.Provider value={{ theme: themeName, toggleTheme }}>
			<ThemeProvider theme={theme}>
				<CssBaseline enableColorScheme={true} />
				<Header />
				{children}
			</ThemeProvider>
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
