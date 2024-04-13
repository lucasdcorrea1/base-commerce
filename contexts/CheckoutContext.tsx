// CheckoutContext.js

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNotification } from './NotificationContext';
import { CartItem } from '@/models/CartInterface';

// Enumeração das etapas de checkout
enum CheckoutStage {
	Browsing, // Navegando pelos produtos
	Reviewing, // Revisando o carrinho e preparando para pagamento
	Payment, // Preenchendo informações de pagamento
	Completed, // Finalizado
}

interface CheckoutContextType {
	checkoutItems: CartItem[];
	checkoutStage: CheckoutStage;
	addCheckoutItem: (item: CartItem) => void;
	removeCheckoutItem: (itemId: number) => void;
	updateCheckoutItem: (itemId: number, quantity: number) => void;
	getCheckoutItemQuantity: (itemId: number) => number;
	getTotalPrice: () => number;
	clearCheckout: () => void;
	setCheckoutStage: (stage: CheckoutStage) => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

const getStoredCheckout = () => {
	const stored = localStorage.getItem('checkout');
	return stored ? JSON.parse(stored) : { items: [], stage: CheckoutStage.Browsing };
};

export const CheckoutProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [checkoutState, setCheckoutState] = useState(() => getStoredCheckout());
	const { showAlert } = useNotification();

	useEffect(() => {
		localStorage.setItem('checkout', JSON.stringify(checkoutState));
	}, [checkoutState]);

	const addCheckoutItem = (newItem: CartItem) => {
		const newItems = checkoutState.items
			.map((item: { id: number; quantity: number }) =>
				item.id === newItem.id ? { ...item, quantity: item.quantity + newItem.quantity } : item
			)
			.concat(checkoutState.items.some((item: { id: number }) => item.id === newItem.id) ? [] : [newItem]);
		setCheckoutState({ ...checkoutState, items: newItems });
		showAlert(`${newItem.title} adicionado ao checkout!`, 'success');
	};

	const removeCheckoutItem = (itemId: number) => {
		const newItems = checkoutState.items.filter((item: { id: number }) => item.id !== itemId);
		setCheckoutState({ ...checkoutState, items: newItems });
		showAlert('Item removido do checkout!', 'success');
	};

	const updateCheckoutItem = (itemId: number, quantity: number) => {
		const newItems = checkoutState.items.map((item: { id: number }) => (item.id === itemId ? { ...item, quantity } : item));
		setCheckoutState({ ...checkoutState, items: newItems });
	};

	const clearCheckout = () => {
		setCheckoutState({ items: [], stage: CheckoutStage.Browsing });
		showAlert('Checkout limpo!', 'success');
	};

	const setCheckoutStage = (stage: CheckoutStage) => {
		setCheckoutState({ ...checkoutState, stage });
	};

	return (
		<CheckoutContext.Provider
			value={{
				checkoutItems: checkoutState.items,
				checkoutStage: checkoutState.stage,
				addCheckoutItem,
				removeCheckoutItem,
				updateCheckoutItem,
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
			}}
		>
			{children}
		</CheckoutContext.Provider>
	);
};

export const useCheckoutContext = () => {
	const context = useContext(CheckoutContext);
	if (!context) {
		throw new Error('useCheckoutContext must be used within a CheckoutProvider');
	}
	return context;
};
