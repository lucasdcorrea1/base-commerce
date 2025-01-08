import { Order } from '@/models/OrderInterface';
import OrderApi from '@/service/api/OrderApi';
import React, { ReactNode, createContext, useContext, useState } from 'react';

interface OrderContextType {
	loading: boolean;
	getOrders: () => Promise<Order[]>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [loading, setLoading] = useState<boolean>(true);

	const getOrders = () => {
		const orders = OrderApi.getOrders();

		return orders;
	};

	return (
		<OrderContext.Provider
			value={{
				loading,
				getOrders,
			}}
		>
			{children}
		</OrderContext.Provider>
	);
};

export const useOrderContext = () => {
	const context = useContext(OrderContext);
	if (context === undefined) {
		throw new Error('useOrder must be used within a OrderProvider');
	}
	return context;
};
