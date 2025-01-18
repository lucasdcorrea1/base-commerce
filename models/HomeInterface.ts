import { Banner } from './BannerInterface';
import { SeoData } from './GenericInterface';
import { Product } from './ProductInterface';

export interface HomePage {
	seo: SeoData;
	components: any;
	shopName: string;
	products: Product[];
	banners: Banner[];
}

export interface ComponentConfig {
	type: string;
	theme?: Theme;
	props: {
		[key: string]: any;
	};
}

export interface PageConfig {
	page: string;
	components: ComponentConfig[];
}

export type Theme = 'default' | 'neon';
