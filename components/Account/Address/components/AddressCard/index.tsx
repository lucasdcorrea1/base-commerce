import React from 'react';
import { Button, Card, CardActions, CardContent, Typography } from '@mui/material';

import { Close, Create } from '@mui/icons-material';
import { AddressInterface } from '@/models/AddressInterface';

interface AddressCardProps {
	address: AddressInterface;
	onEditModal: (id: number) => void;
	onDelete: (id: number) => void;
}
const AddressCard: React.FC<AddressCardProps> = ({ address, onEditModal, onDelete }) => {
	const handleEditModal = () => {
		if (address.id) onEditModal(address.id);
	};

	const handleDelete = () => {
		if (address.id) onDelete(address.id);
	};

	return (
		<Card>
			<CardContent>
				<Typography variant="h6" fontWeight={800}>
					{address.responsabily}
				</Typography>
				<Typography variant="subtitle2">
					{address.address}, {address.number} , {address.district}, {address.complement} , {address.city}, {address.state} - {address.cep}
				</Typography>
			</CardContent>
			<CardActions>
				<Button onClick={handleEditModal} size="small" variant="outlined" color="secondary">
					<Create fontSize="small" />
					Alterar
				</Button>
				<Button onClick={handleDelete} size="small" variant="outlined" color="error">
					<Close fontSize="small" />
					Excluir
				</Button>
			</CardActions>
		</Card>
	);
};

export default AddressCard;
