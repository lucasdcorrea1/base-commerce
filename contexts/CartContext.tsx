// CartContext.js

import React, { ReactNode, createContext, useContext, useState } from 'react';
import { CartItem } from '@/models/CartInterface';
import { useRouter } from 'next/router';
import { useCheckoutContext } from './CheckoutContext';

interface CartContextType {
	loading: boolean;
	createCheckout: (checkout: CartItem[]) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const router = useRouter();

	const { checkoutItems, getTotalPrice, updateCheckout, updateCheckoutVoucher } = useCheckoutContext();

	const [loading, setLoading] = useState<boolean>(true);

	const createCheckout = (checkoutItems: CartItem[]) => {
		setLoading(true);

		// const checkoutCopy: CartCheckout = {
		// 	...checkout,
		// 	shipping: checkout.shipping,
		// 	stage: CheckoutStage.Reviewing,
		// 	items: checkoutItems,
		// 	total: getTotalPrice() + checkout.shipping.price ?? 0,
		// };
		// localStorage.setItem('checkout', JSON.stringify(checkoutCopy));

		// if (checkoutCopy.checkout.voucher.name !== '') updateCheckoutVoucher(checkoutCopy.checkout.voucher);

		// updateCheckout(checkoutCopy);
		// router.push('/checkout/account');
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
