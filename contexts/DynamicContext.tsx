// PaymentContext.js

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import DynamicApi from '@/service/api/DynamicApi';
import { Component, DynamicComponent } from '@/models/DynamicInterface';

interface DynamicContextType {
	component: Component[];
	setComponent: React.Dispatch<React.SetStateAction<Component[]>>;
	// fetchComponents: (route: string) => Promise<DynamicComponent>;
}

const DynamicContext = createContext<DynamicContextType | undefined>(undefined);

// const getStoredCheckout = () => {
// 	const stored = localStorage.getItem('checkout');
// 	return stored ? JSON.parse(stored) : { items: [], stage: CheckoutStage.Browsing, checkout: [] };
// };

export const DynamicProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [loading, setLoading] = useState<boolean>(false);
	const [component, setComponent] = useState<Component[]>([{ id: 0, type: '', children: [] }]);

	const fetchComponents = async (route: string) => {
		setLoading(true);
		const component = await DynamicApi.loadComponents(route);
		setComponent(component);
		setLoading(false);
	};

	useEffect(() => {
		const route = typeof window !== 'undefined' ? window.location.pathname : '';
		fetchComponents(route);
	}, []);

	return <DynamicContext.Provider value={{ component, setComponent }}>{children}</DynamicContext.Provider>;
};

export const useDynamicContext = () => {
	const context = useContext(DynamicContext);
	if (!context) {
		throw new Error('DynamicContext must be used within a DynamicProvider');
	}
	return context;
};
