// CartContext.js

import React, { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { useNotification } from './NotificationContext';

// Definindo a interface dos itens do carrinho para TypeScript, se necessário
export interface CartItem {
	id: number;
	title: string;
	src: string;
	price: number;
	quantity: number;
}

interface CartContextType {
	cartItems: CartItem[];
	addToCart: (item: CartItem) => void;
	removeFromCart: (itemId: number) => void;
	updateItemCart: (itemId: number, quantity: number) => void;
	getItemQuantity: (itemId: number) => number;
	getTotalPrice: () => number;
	clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Função utilitária para obter o carrinho do localStorage
const getStoredCart = (): CartItem[] => {
	const storedCart = localStorage.getItem('cart');
	return storedCart ? JSON.parse(storedCart) : [];
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [cartItems, setCartItems] = useState<CartItem[]>(getStoredCart);
	const { showAlert } = useNotification();

	// Salva o carrinho atualizado no localStorage sempre que cartItems mudar
	useEffect(() => {
		localStorage.setItem('cart', JSON.stringify(cartItems));
	}, [cartItems]);

	const addToCart = (newItem: CartItem) => {
		setCartItems(prevItems => {
			// Verifica se o item já existe no carrinho
			const itemExists = prevItems.find(item => item.id === newItem.id);
			if (itemExists) {
				// Aumenta a quantidade se o item já existe
				return prevItems.map(item => (item.id === newItem.id ? { ...item, quantity: item.quantity + newItem.quantity } : item));
			} else {
				// Adiciona um novo item ao carrinho
				return [...prevItems, newItem];
			}
		});
		showAlert(`${newItem.title} adicionado ao carrinho!`, 'success');
	};

	const removeFromCart = (itemId: number) => {
		setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
		showAlert(`Removido com sucesso!`, 'success');
	};

	const updateItemCart = (itemId: number, quantity: number) => {
		setCartItems(prevItems => {
			// Se a quantidade for menor ou igual a 0, remove o item do carrinho
			if (quantity <= 0) {
				return prevItems.filter(item => item.id !== itemId);
			} else {
				// Atualiza a quantidade do item específico
				return prevItems.map(item => (item.id === itemId ? { ...item, quantity: quantity } : item));
			}
		});
	};

	const getItemQuantity = (itemId: number): number => {
		const item = cartItems.find(item => item.id === itemId);
		return item ? item.quantity : 0;
	};

	const getTotalPrice = (): number => {
		return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
	};

	const clearCart = () => {
		setCartItems([]);
	};

	return (
		<CartContext.Provider value={{ cartItems, addToCart, getItemQuantity, getTotalPrice, updateItemCart, removeFromCart, clearCart }}>
			{children}
		</CartContext.Provider>
	);
};

// Hook personalizado para usar o contexto do carrinho
export const useCartContext = () => {
	const context = useContext(CartContext);
	if (context === undefined) {
		throw new Error('useCart must be used within a CartProvider');
	}
	return context;
};
