import { Banner } from './BannerInterface';
import { SeoData } from './GenericInterface';
import { Product } from './ProductInterface';

export interface HomePage {
	seo: SeoData;
	shopName: string;
	products: Product[];
	banners: Banner[];
}
