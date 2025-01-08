import { Payment } from './../../models/CartInterface';
import { useNotification } from '@/contexts/NotificationContext';
import { api } from './Api';
import { CheckoutRequest } from '@/models/CheckoutInterface';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/pages/api/auth/[...nextauth]';

const CheckoutApi = {
	createCheckout: async (checkout: CheckoutRequest): Promise<void> => {
		try {
			// const session = await getServerSession(authOptions);

			// console.log('session', session);
			const response = await api.post('/order', {
				...checkout,
			});

			console.log(response.data.data);
			const { invoiceUrl } = response.data.data.payment;
			if (invoiceUrl) {
				window.open(invoiceUrl, '_blank');
			}
			// if (!response) {
			// 	throw new Error('Erro ao registrar conta');
			// }
		} catch (error) {
			console.error('Failed to register account:', error);
			// showAlert('Ocorreu um problema!', 'error');
			// throw error;
		}
	},
};

export default CheckoutApi;
