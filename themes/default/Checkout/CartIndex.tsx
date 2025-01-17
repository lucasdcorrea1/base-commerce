// theme/default/Cart/CartIndex.tsx

import React from 'react';

import CartPage from '@/components/themes/default/Checkout/Cart/CartPage';
import { AccountAddressProvider } from '@/contexts/AddressContext';
import { CheckoutProvider } from '@/contexts/CheckoutContext';
import { CartProvider } from '@/contexts/CartContext';

const Cart = () => {
	return (
		<CheckoutProvider>
			<CartProvider>
				<AccountAddressProvider>
					<CartPage />
				</AccountAddressProvider>
			</CartProvider>
		</CheckoutProvider>
	);
};

export default Cart;
