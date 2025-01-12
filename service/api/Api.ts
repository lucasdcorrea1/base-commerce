import axios from 'axios';
import { getSession, signOut } from 'next-auth/react';

export const api = axios.create({
	baseURL: 'https://apihml.codecrafterrs.com.br/api/v1',
	timeout: 30000,
	headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
	async config => {
		if (typeof window !== 'undefined') {
			const session = await getSession();

			// Se existir uma session, checa se está expirada
			if (session) {
				// Verifica se a data de expiração < data atual
				if (new Date(session.expires) < new Date()) {
					// Se expirado, faz signOut
					signOut();
					// Opcional: podemos rejeitar essa request para não prosseguir
					return Promise.reject(new Error('Sessão expirada!'));
				}

				// Se não expirou e tem token, adiciona no header
				const bearer = session?.user?.token;
				if (bearer) {
					config.headers.Authorization = `Bearer ${bearer}`;
				}
			}
			// Se não tiver session, não faz nada específico (usuário não logado)
		}
		return config;
	},
	error => {
		return Promise.reject(error);
	}
);
