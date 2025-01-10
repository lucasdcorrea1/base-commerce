import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

interface GlobalContextType {
	showAlert: (message: string, severity?: 'error' | 'warning' | 'info' | 'success') => void;
	setLoading: (value: boolean) => void;
	loading: boolean;
}

const GlobalContext = createContext<GlobalContextType | null>(null);

export const GlobalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [open, setOpen] = useState<boolean>(false);
	const [message, setMessage] = useState<string>('');
	const [severity, setSeverity] = useState<'error' | 'warning' | 'info' | 'success'>('info');
	const [loading, setLoading] = useState(false);

	const showAlert = useCallback((message: string, severity: 'error' | 'warning' | 'info' | 'success' = 'info') => {
		setMessage(message);
		setSeverity(severity);
		setOpen(true);
	}, []);

	// Ajuste na tipagem do handleClose para compatibilidade com Snackbar onClose
	const handleClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
		if (reason === 'clickaway') {
			return;
		}
		setOpen(false);
	};

	return (
		<GlobalContext.Provider value={{ loading, setLoading, showAlert }}>
			{children}
			<Snackbar open={open} autoHideDuration={4000} onClose={handleClose}>
				<MuiAlert elevation={6} variant="filled" onClose={handleClose} severity={severity}>
					{message}
				</MuiAlert>
			</Snackbar>
		</GlobalContext.Provider>
	);
};

export const useGlobalContext = (): GlobalContextType => {
	const context = useContext(GlobalContext);
	if (!context) {
		throw new Error('useGlobal must be used within a GlobalProvider');
	}
	return context;
};
