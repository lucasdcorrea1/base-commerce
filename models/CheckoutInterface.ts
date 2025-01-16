export interface CheckoutRequest {
	installmentCount: Number;
	userId: Number | null;
	totalPrice: Number;
	items: CheckoutItems[];
}

export interface CheckoutItems {
	productId: string;
	quantity: number;
	price: number;
}
