// PaymentContext.js

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNotification } from './NotificationContext';
import { CartItem } from '@/models/CartInterface';
import { useRouter } from 'next/router';

// Enumeração das etapas de checkout
enum CheckoutStage {
	Browsing,
	Reviewing,
	Payment,
	Completed,
}

interface PaymentContextType {
	checkoutItems: CartItem[];
	checkoutStage: CheckoutStage;
	getCheckoutItemQuantity: (itemId: number) => number;
	getTotalPrice: () => number;
	clearCheckout: () => void;
	setCheckoutStage: (stage: CheckoutStage) => void;
	createOrder: () => void;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

const getStoredCheckout = () => {
	const stored = localStorage.getItem('checkout');
	return stored ? JSON.parse(stored) : { items: [], stage: CheckoutStage.Browsing, checkout: [] };
};

export const PaymentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [checkoutState, setCheckoutState] = useState(() => getStoredCheckout());
	const { showAlert } = useNotification();
	const router = useRouter();

	useEffect(() => {
		localStorage.setItem('checkout', JSON.stringify(checkoutState));
	}, [checkoutState]);

	const clearCheckout = () => {
		setCheckoutState({ items: [], stage: CheckoutStage.Browsing });
		showAlert('Checkout limpo!', 'success');
	};

	const setCheckoutStage = (stage: CheckoutStage) => {
		setCheckoutState({ ...checkoutState, stage });
	};

	const createOrder = () => {
		setCheckoutStage(CheckoutStage.Payment);
		router.push('/order');
		showAlert('Pagamento criado!', 'success');
	};

	return (
		<PaymentContext.Provider
			value={{
				checkoutItems: checkoutState.items,
				checkoutStage: checkoutState.stage,
				getCheckoutItemQuantity: itemId => {
					const item = checkoutState.items.find((item: { id: number }) => item.id === itemId);
					return item ? item.quantity : 0;
				},
				getTotalPrice: () => {
					// Verifica se checkoutState.items é definido e tem elementos antes de chamar reduce
					return checkoutState.items && checkoutState.items.length > 0
						? checkoutState.items.reduce(
								(total: number, item: { price: number; quantity: number }) => total + item.price * item.quantity,
								0
						  )
						: 0;
				},

				clearCheckout,
				setCheckoutStage,
				createOrder,
			}}
		>
			{children}
		</PaymentContext.Provider>
	);
};

export const usePaymentContext = () => {
	const context = useContext(PaymentContext);
	if (!context) {
		throw new Error('PaymentContext must be used within a CheckoutProvider');
	}
	return context;
};
