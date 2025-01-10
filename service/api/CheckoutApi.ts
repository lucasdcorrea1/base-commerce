import { api } from './Api';
import { CheckoutRequest } from '@/models/CheckoutInterface';

const CheckoutApi = {
	createCheckout: async (checkout: CheckoutRequest): Promise<void> => {
		try {
			const response = await api.post('/order', {
				...checkout,
			});

			const { invoiceUrl } = response.data.data.payment;
			if (invoiceUrl) {
				window.open(invoiceUrl, '_blank');
			}
		} catch (error) {
			console.error('Failed to register account:', error);
		}
	},
};

export default CheckoutApi;
