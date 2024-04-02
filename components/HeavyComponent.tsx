import { useTheme } from '@/contexts/ThemeContexts';

const ThemedComponent: React.FC = () => {
	const { theme, toggleTheme } = useTheme();

	return (
		<div style={{ background: theme === 'light' ? '#fff' : '#333', color: theme === 'light' ? '#000' : '#fff' }}>
			<p>Este é um componente temático!</p>
			<button onClick={toggleTheme}>Trocar Tema</button>
		</div>
	);
};

export default ThemedComponent;
