import React, { useState } from 'react';
import { Box, Button, Grid, Typography } from '@mui/material';
import AddressCard from './components/AddressCard';
import MuiContainer from '@/components/shared/MuiContainer';
import { Add } from '@mui/icons-material';
import AddressModal from './components/AddressModal';
import ConfirmModal from '@/components/ConfirmModal';
import { useAccountAddressContext } from '@/contexts/AccountAddressContext';

export interface AddressInterface {
	id?: number;
	responsabily?: string;
	cep: string;
	address: string;
	number: string;
	district: string;
	complement: string;
	city: string;
	state: string;
}

export const initialStateAddressInterface = {
	id: 0,
	responsabily: '',
	cep: '',
	address: '',
	number: '',
	district: '',
	complement: '',
	city: '',
	state: '',
};
interface AddressProps {}

const Address: React.FC<AddressProps> = () => {
	const { addressess, removeAddress } = useAccountAddressContext();

	const [addressModalData, setAddressModalData] = useState<AddressInterface>(initialStateAddressInterface);

	const [addressModal, setAddressModal] = useState<boolean>(false);
	const openAddressModal = () => setAddressModal(true);
	const handleCloseAddressModal = () => {
		setAddressModal(false);
		setAddressId(0);
		setAddressModalData(initialStateAddressInterface);
	};

	const [confirmModal, setConfirmModal] = useState<boolean>(false);
	const [addressId, setAddressId] = useState<number>(0);

	const openConfirmModal = () => setConfirmModal(true);
	const handleCloseConfirmModal = () => {
		setConfirmModal(false);
		setAddressId(0);
	};

	const handleAcceptConfirmModal = () => {
		handleDelete(addressId);
		handleCloseConfirmModal();
	};

	const handleEditModal = (id: number) => {
		setAddressModalData(addressess.find(address => address.id === id) || initialStateAddressInterface);
		setAddressModal(true);
	};

	const handleDeleteConfirmModal = (id: number) => {
		setAddressId(id);
		openConfirmModal();
	};

	const handleDelete = (id: number) => {
		removeAddress(id);
		handleCloseAddressModal();
	};

	return (
		<MuiContainer>
			<AddressModal open={addressModal} address={addressModalData} onClose={handleCloseAddressModal} />
			<ConfirmModal title="Excluir endereço?" open={confirmModal} onClose={handleCloseConfirmModal} onAccept={handleAcceptConfirmModal} />
			<Box display="flex" justifyContent="end" marginBottom={2}>
				<Button variant="contained" color="primary" onClick={openAddressModal}>
					<Add />
					Novo Endereço
				</Button>
			</Box>
			{addressess.length === 0 ? (
				<Typography variant="subtitle2" fontWeight={700}>
					{' '}
					Nenhum endereço foi encontrado.
				</Typography>
			) : (
				<Grid container spacing={2}>
					{addressess.map(address => (
						<Grid item xs={12} md={6} lg={6} key={address.id}>
							<AddressCard address={address} onEditModal={handleEditModal} onDelete={handleDeleteConfirmModal} />
						</Grid>
					))}
				</Grid>
			)}
		</MuiContainer>
	);
};

export default Address;
