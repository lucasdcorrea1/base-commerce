import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert, { AlertProps } from '@mui/material/Alert';

interface NotificationContextType {
	showAlert: (message: string, severity?: 'error' | 'warning' | 'info' | 'success') => void;
}

const NotificationContext = createContext<NotificationContextType | null>(null);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [open, setOpen] = useState<boolean>(false);
	const [message, setMessage] = useState<string>('');
	const [severity, setSeverity] = useState<'error' | 'warning' | 'info' | 'success'>('info');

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

	const contextValue = { showAlert };

	return (
		<NotificationContext.Provider value={contextValue}>
			{children}
			<Snackbar open={open} autoHideDuration={4000} onClose={handleClose}>
				<MuiAlert elevation={6} variant="filled" onClose={handleClose} severity={severity}>
					{message}
				</MuiAlert>
			</Snackbar>
		</NotificationContext.Provider>
	);
};

export const useNotification = (): NotificationContextType => {
	const context = useContext(NotificationContext);
	if (!context) {
		throw new Error('useNotification must be used within a NotificationProvider');
	}
	return context;
};
