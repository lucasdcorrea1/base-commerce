import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

export default NextAuth({
	// Configure um ou mais provedores de autenticação
	providers: [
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
			return baseUrl;
		},
		async session({ session, user, token }) {
			session.user = { ...session.user, ...token };

			return session;
		},
		async jwt({ token, user, account, profile, isNewUser }) {
			if (user) {
				token.user = user;
			}
			if (account) {
				token.account = account;
			}
			return token;
		},
	},
	// Configure opções adicionais aqui
});
