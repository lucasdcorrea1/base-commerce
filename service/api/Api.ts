import axios from 'axios';
import { getSession } from 'next-auth/react';

export const api = axios.create({
	baseURL: 'https://apihml.codecrafterrs.com.br/api/v1',
	timeout: 30000,
	headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
	async config => {
		if (typeof window !== 'undefined') {
			const session = await getSession();
			const bearer = session?.user?.token;

			if (bearer) {
				config.headers.Authorization = `Bearer ${bearer}`;
			}
		}
		return config;
	},
	error => {
		return Promise.reject(error);
	}
);
