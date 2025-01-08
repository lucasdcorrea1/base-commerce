import { api } from './Api';
import { Order } from '@/models/OrderInterface';

const OrderApi = {
	getOrders: async (): Promise<Order[]> => {
		try {
			const response = await api.get('/order');

			return response.data.data as Order[];
		} catch (error) {
			console.error('Failed to register account:', error);
			return [];
		}
	},
};

export default OrderApi;
