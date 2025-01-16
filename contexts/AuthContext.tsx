import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
	token: string | null;
	user: any | null;
	isLoggedIn: boolean;
	setAuth: (token: string, user: any) => void;
	logout: () => void;
	initializeAuth: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [token, setToken] = useState<string | null>(null);
	const [user, setUser] = useState<any | null>(null);

	// Verifica se o usuário está logado
	const isLoggedIn = Boolean(token && user);

	// Inicializa o estado de autenticação a partir do localStorage
	const initializeAuth = () => {
		const storedToken = localStorage.getItem('authToken');
		const storedUser = localStorage.getItem('authUser');
		if (storedToken && storedUser) {
			setToken(storedToken);
			setUser(JSON.parse(storedUser));
		}
	};

	// Define o token e o usuário, e salva no localStorage
	const setAuth = (authToken: string, authUser: any) => {
		setToken(authToken);
		setUser(authUser);
		localStorage.setItem('authToken', authToken);
		localStorage.setItem('authUser', JSON.stringify(authUser));
	};

	// Remove o token e o usuário, e limpa o localStorage
	const logout = () => {
		setToken(null);
		setUser(null);
		localStorage.removeItem('authToken');
		localStorage.removeItem('authUser');
	};

	// Inicializa a autenticação ao carregar o componente
	useEffect(() => {
		initializeAuth();
	}, []);

	return <AuthContext.Provider value={{ token, user, isLoggedIn, setAuth, logout, initializeAuth }}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error('useAuthContext must be used within an AuthProvider');
	}
	return context;
};
