import NextAuth from 'next-auth';
import { JWT } from 'next-auth/jwt';

declare module 'next-auth/jwt' {
	interface JWT {
		id: number; // ID do usuário
		token: string; // Token JWT personalizado
	}
}

declare module 'next-auth' {
	/**
	 * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
	 */
	interface User {
		id: number;
		name: string;
		email: string;
		token: string;
	}
	interface Session {
		user: {
			email: string;
			name: string;
			image: string;
			id: number;
			token: string;
		};
	}
}
