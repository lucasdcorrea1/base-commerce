import { NotificationProvider } from '@/contexts/NotificationContext';
import { ThemeProvider } from '@/contexts/ThemeContexts';
import type { AppProps } from 'next/app';
import './style.css';
function MyApp({ Component, pageProps }: AppProps) {
	return (
		<ThemeProvider>
			<NotificationProvider>
				<Component {...pageProps} />
			</NotificationProvider>
		</ThemeProvider>
	);
}

export default MyApp;
