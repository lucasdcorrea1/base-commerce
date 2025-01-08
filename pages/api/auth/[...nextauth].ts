import NextAuth, { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import { api } from '@/service/api/Api';
import axios from 'axios';

export const authOptions: NextAuthOptions = {
	// Configure um ou mais provedores de autenticação

	providers: [
		CredentialsProvider({
			name: 'Credentials',
			credentials: {
				email: { label: 'Email', type: 'email', placeholder: 'Digite seu email' },
				password: { label: 'Senha', type: 'password' },
			},
			async authorize(credentials) {
				console.log({ credentials });

				const response = await axios.post('https://apihml.codecrafterrs.com.br/api/v1/auth/login', {
					email: credentials?.email,
					password: credentials?.password,
				});

				const { data } = response.data;
				if (data) {
					return {
						id: data.user.id,
						name: data.user.name,
						email: data.user.email,
						token: data.token,
					};
				} else {
					return null;
				}
			},
		}),
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID ?? '',
			clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
		}),
		// Adicione mais provedores aqui conforme necessário
	],
	callbacks: {
		async signIn({ user, account, profile, email, credentials }) {
			return true;
		},
		async redirect({ url, baseUrl }) {
			return url;
		},
		async session({ session, token, user }) {
			session.user.token = token.token;
			session.user.id = token.id;

			return session;
		},
		async jwt({ token, user, account }) {
			console.log('usuario: ', user);
			console.log('conta: ', account);

			if (user) {
				token.id = Number(user.id);
				token.name = user.name;
				token.email = user.email;
				token.token = user.token;
			}
			if (account) {
				token.account = account;
			}
			return token;
		},
	},
	// Configure opções adicionais aqui
};

export default NextAuth(authOptions);
