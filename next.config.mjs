/** @type {import('next').NextConfig} */
const nextConfig = {
	compiler: {
		styledComponents: true,
	},
	// Can be safely removed in newer versions of Next.js

	webpack(config, { isServer, webpack }) {
		config.resolve.fallback = {
			// if you miss it, all the other options in fallback, specified
			// by next.js will be dropped.
			...config.resolve.fallback,

			fs: false, // the solution
		};

		if (!isServer) {
			// Configura o Module Federation manualmente
			config.plugins.push(
				new webpack.container.ModuleFederationPlugin({
					name: 'hostApp', // Nome do host
					remotes: {
						brillify: 'brillify@http://localhost:3000/remoteEntry.js', // Nome e URL do remote
					},
					shared: {
						react: {
							singleton: true,
							eager: true,
							requiredVersion: false,
						},
						'react-dom': {
							singleton: true,
							eager: true,
							requiredVersion: false,
						},
						// Adicione outras dependências compartilhadas conforme necessário
					},
				})
			);
		}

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
			{
				protocol: 'https',
				hostname: 'cf.shopee.com.br',
				port: '',
				pathname: '/file/**',
			},
			{
				protocol: 'https',
				hostname: 'acdn.mitiendanube.com',
				port: '',
				pathname: '/stores/**',
			},
			{
				protocol: 'https',
				hostname: 'code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com',
				port: '',
				pathname: '/code-crafterrs-ecommerce-admin-api/**',
			},
		],
	},

	// Mapeamento de rotas
	async rewrites() {
		return [
			{
				source: '/produtos',
				destination: '/product',
			},
			{
				source: '/categoria',
				destination: '/category',
			},
			{
				source: '/categoria/:slug*',
				destination: '/category/:slug*',
			},
			// Adicione mais reescritas conforme necessário
		];
	},
};

export default nextConfig;
