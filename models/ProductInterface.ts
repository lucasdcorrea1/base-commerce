export interface Product {
	id: number;
	name: string;
	images: Array<ProductImages>;
	// rating: number;
	price: number;
	priceDiscount: number;
	description: string;
}

export interface ProductImages {
	isMain: boolean;
	url: string;
}
