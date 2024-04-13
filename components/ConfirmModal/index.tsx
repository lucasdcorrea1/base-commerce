import React from 'react';

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';

interface ConfirmModalProps {
	title: string;
	open: boolean;
	acceptButton?: string;
	cancelButton?: string;
	onAccept: () => void;
	onClose: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ title, open, onClose, onAccept, cancelButton, acceptButton }: ConfirmModalProps) => {
	const handleClose = () => onClose();
	const handleAccept = () => onAccept();

	return (
		<Dialog open={open} onClose={onClose} maxWidth="xs">
			<DialogTitle>
				<Typography variant="h6" fontWeight={700}>
					{title}
				</Typography>
			</DialogTitle>
			<DialogContent>
				<Typography variant="subtitle2" fontWeight={400}>
					Deseja prosseguir com a exclusão? A ação não poderá ser desfeita
				</Typography>
			</DialogContent>
			<DialogActions>
				<Button onClick={handleClose} variant="contained" color="error">
					{cancelButton ?? 'Cancelar'}
				</Button>
				<Button onClick={handleAccept} variant="contained" color="success">
					{acceptButton ?? 'Aceitar'}
				</Button>
			</DialogActions>
		</Dialog>
	);
};
export default ConfirmModal;
