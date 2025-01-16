export interface Order {
	id: number;
	customerId: number;
	totalPrice: number;
	orderDate: string;
	items: {
		id: number;
		productId: number;
		quantity: number;
		price: number;
	}[];
	payment: {
		id: number;
		paymentId: string;
		orderId: number;
		userId: number;
		customerId: string;
		status: string;
		invoiceUrl: string;
		value: number;
		dueDate: string;
		description: string;
		installmentCount: number;
		externalReference: string;
		createdAt: string;
	};
}
