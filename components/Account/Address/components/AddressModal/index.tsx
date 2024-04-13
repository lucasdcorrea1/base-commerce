import React from 'react';

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, TextField, Typography } from '@mui/material';
import { AddressInterface } from '../..';

interface AddressModalProps {
	address: AddressInterface;
	open: boolean;
	onClose: () => void;
}

const AddressModal: React.FC<AddressModalProps> = ({ address, open, onClose }) => {
	const isEdit = !!address.id;

	const handleSaveAddress = () => {
		if (isEdit) {
			console.log('update');
		} else {
			console.log('new');
		}
	};
	return (
		<Dialog open={open} onClose={onClose}>
			<DialogTitle>
				<Typography variant="h6" fontWeight={700}>
					{address.id ? 'Editar' : 'Novo'} Endereço
				</Typography>
			</DialogTitle>
			<DialogContent>
				<Grid padding={1} container spacing={2} xs={12} md={12} lg={12}>
					<Grid item xs={12} md={12} lg={12}>
						<TextField fullWidth label="Responsável" value={address.responsabily} />
					</Grid>
					<Grid item xs={12} md={12}>
						<TextField fullWidth label="CEP" value={address.cep} />
					</Grid>
					<Grid item xs={12} md={8}>
						<TextField fullWidth label="Endereço" value={address.address} />
					</Grid>
					<Grid item xs={12} md={4}>
						<TextField fullWidth label="Número" value={address.number} />
					</Grid>
					<Grid item xs={12} md={6}>
						<TextField fullWidth label="Bairro" value={address.district} />
					</Grid>
					<Grid item xs={12} md={6}>
						<TextField fullWidth label="Complemento" value={address.complement} />
					</Grid>
					<Grid item xs={12} md={6}>
						<TextField fullWidth label="Cidade" value={address.city} />
					</Grid>
					<Grid item xs={12} md={6}>
						<TextField fullWidth label="Estado" value={address.state} />
					</Grid>
				</Grid>
			</DialogContent>
			<DialogActions>
				<Button onClick={handleSaveAddress} variant="contained" color="success">
					Salvar
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default AddressModal;
