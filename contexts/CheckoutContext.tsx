// CheckoutContext.js

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNotification } from './NotificationContext';
import { CartItem } from '@/models/CartInterface';

interface CheckoutContextType {
	// checkoutItems: CartItem[];
	// addCheckoutItem: (item: CartItem) => void;
	// removeCheckoutItem: (itemId: number) => void;
	// updateCheckoutItem: (itemId: number, quantity: number) => void;
	// getCheckoutItemQuantity: (itemId: number) => number;
	// getTotalPrice: () => number;
	// clearCheckout: () => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

const getStoredCheckout = (): CartItem[] => {
	const storedCheckout = localStorage.getItem('checkout');
	return storedCheckout ? JSON.parse(storedCheckout) : [];
};

export const CheckoutProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	// const [checkoutItems, setCheckoutItems] = useState<CartItem[]>(getStoredCheckout);
	const { showAlert } = useNotification();

	// useEffect(() => {
	// 	localStorage.setItem('checkout', JSON.stringify(checkoutItems));
	// }, [checkoutItems]);

	// const addCheckoutItem = (newItem: CartItem) => {
	// 	setCheckoutItems(prevItems => {
	// 		const itemExists = prevItems.find(item => item.id === newItem.id);
	// 		if (itemExists) {
	// 			return prevItems.map(item => (item.id === newItem.id ? { ...item, quantity: item.quantity + newItem.quantity } : item));
	// 		} else {
	// 			return [...prevItems, newItem];
	// 		}
	// 	});
	// 	showAlert(`${newItem.title} adicionado ao checkout!`, 'success');
	// };

	// const removeCheckoutItem = (itemId: number) => {
	// 	setCheckoutItems(prevItems => prevItems.filter(item => item.id !== itemId));
	// 	showAlert('Item removido do checkout!', 'success');
	// };

	// const updateCheckoutItem = (itemId: number, quantity: number) => {
	// 	setCheckoutItems(prevItems => prevItems.map(item => (item.id === itemId ? { ...item, quantity } : item)));
	// };

	// const clearCheckout = () => {
	// 	setCheckoutItems([]);
	// 	showAlert('Checkout limpo!', 'success');
	// };

	return (
		<CheckoutContext.Provider
			value={
				{
					// checkoutItems,
					// addCheckoutItem,
					// removeCheckoutItem,
					// updateCheckoutItem,
					// getCheckoutItemQuantity: (itemId: number) => {
					// 	const item = checkoutItems.find(item => item.id === itemId);
					// 	return item ? item.quantity : 0;
					// },
					// getTotalPrice: () => checkoutItems.reduce((total, item) => total + item.price * item.quantity, 0),
					// clearCheckout,
				}
			}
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
