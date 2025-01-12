// themes/default/ThemeProvider.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Header from '../Header';
import { Public_Sans } from 'next/font/google';
import MarqueeText from '@/components/ScrollingBanner';
import Footer from '@/components/Footer';
import { CheckoutProvider } from '@/contexts/CheckoutContext';
import { SessionProvider } from 'next-auth/react';
import ThemeApi from '@/service/api/ThemeApi';
import { Banner } from '@/models/BannerInterface';

const publicaSans = Public_Sans({
	weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
	style: ['normal', 'italic'],
	subsets: ['latin'],
});

type Theme = 'dark' | 'light';

type StoreThemeContextType = {
	theme: Theme;
	toggleTheme: (theme: Theme) => void;
	fetchBanners: () => Promise<Banner[]>;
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
				main: '#b42844', // Uma cor azul suave para o tema claro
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
			fontFamily: publicaSans.style.fontFamily,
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
		breakpoints: {
			values: {
				xs: 0,
				sm: 600,
				md: 960,
				lg: 1280,
				xl: 1920,
			},
		},
		shape: {
			borderRadius: 18, // Define o border-radius padrão global
		},
		components: {
			MuiButton: {
				styleOverrides: {
					root: {
						boxShadow: 'none', // Remove a elevação (shadow)
						'&:hover': {
							boxShadow: 'none', // Remove a elevação ao passar o mouse
						},
					},
				},
			},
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
			fontFamily: publicaSans.style.fontFamily,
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
		shape: {
			borderRadius: 18, // Define o border-radius padrão global
		},
		components: {
			MuiButton: {
				styleOverrides: {
					root: {
						boxShadow: 'none', // Remove a elevação (shadow)
						'&:hover': {
							boxShadow: 'none', // Remove a elevação ao passar o mouse
						},
					},
				},
			},
		},
	});
	const theme = themeName === 'light' ? lightTheme : darkTheme;

	const fetchBanners = async () => {
		const banners = await ThemeApi.fetchBanners();

		return banners;
	};
	return (
		<StoreThemeContext.Provider value={{ theme: themeName, toggleTheme, fetchBanners }}>
			<SessionProvider>
				<ThemeProvider theme={theme}>
					<CssBaseline enableColorScheme={true} />
					<CheckoutProvider>
						<MarqueeText />
						<Header />
						{children}
						<Footer />
					</CheckoutProvider>
				</ThemeProvider>
			</SessionProvider>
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
