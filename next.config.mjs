/** @type {import('next').NextConfig} */
const nextConfig = {
	compiler: {
		styledComponents: true,
	},
	future: {
		webpack5: true,
	},
	webpack(config) {
		config.resolve.fallback = {
			...config.resolve.fallback,
			fs: false,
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
