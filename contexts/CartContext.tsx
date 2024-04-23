// CartContext.js

import React, { ReactNode, createContext, useContext, useState } from 'react';
import { useNotification } from './NotificationContext';
import { CartCheckout, CheckoutStage } from '@/models/CartInterface';
import { useRouter } from 'next/router';
import { useCheckoutContext } from './CheckoutContext';

interface CartContextType {
	loading: boolean;
	createCheckout: (checkout: CartCheckout) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const router = useRouter();

	const { checkoutItems, getTotalPrice, updateCheckout, updateCheckoutVoucher } = useCheckoutContext();
	const { showAlert } = useNotification();

	const [loading, setLoading] = useState<boolean>(true);

	const createCheckout = (checkout: CartCheckout) => {
		setLoading(true);
		const checkoutCopy: CartCheckout = {
			...checkout,
			shipping: checkout.shipping,
			stage: CheckoutStage.Reviewing,
			items: checkoutItems,
			total: getTotalPrice() + checkout.shipping.price ?? 0,
		};
		localStorage.setItem('checkout', JSON.stringify(checkoutCopy));

		if (checkoutCopy.checkout.voucher.name !== '') updateCheckoutVoucher(checkoutCopy.checkout.voucher);

		updateCheckout(checkoutCopy);
		showAlert('Checkout iniciado!', 'success');
		router.push('/checkout');
		setLoading(false);
	};

	return (
		<CartContext.Provider
			value={{
				loading,
				createCheckout,
			}}
		>
			{children}
		</CartContext.Provider>
	);
};

export const useCartContext = () => {
	const context = useContext(CartContext);
	if (context === undefined) {
		throw new Error('useCart must be used within a CartProvider');
	}
	return context;
};
