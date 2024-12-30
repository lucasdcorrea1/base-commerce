/** @type {import('next').NextConfig} */
const nextConfig = {
	compiler: {
		styledComponents: true,
	},
	// Can be safely removed in newer versions of Next.js
	future: {
		// by default, if you customize webpack config, they switch back to version 4.
		// Looks like backward compatibility approach.
		webpack5: true,
	},

	webpack(config) {
		config.resolve.fallback = {
			// if you miss it, all the other options in fallback, specified
			// by next.js will be dropped.
			...config.resolve.fallback,

			fs: false, // the solution
		};

		return config;
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'www.imagensempng.com.br',
				port: '',
				pathname: '/wp-content/uploads/**',
			},
			{
				protocol: 'https',
				hostname: 'bazaar.ui-lib.com',
				port: '',
				pathname: '/_next/**',
			},
			{
				protocol: 'https',
				hostname: 'static.netshoes.com.br',
				port: '',
				pathname: '/produtos/**',
			},
			{
				protocol: 'https',
				hostname: 'picsum.photos',
				port: '',
				pathname: '/**',
			},
		],
	},

	// Mapeamento de rotas
	async rewrites() {
		return [
			{
				source: '/produto',
				destination: '/product',
			},
			// Adicione mais reescritas conforme necessário
		];
	},
};

export default nextConfig;
