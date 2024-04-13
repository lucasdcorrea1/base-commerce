import React, { useState } from 'react';
import { Box, Button, Grid } from '@mui/material';
import AddressCard from './components/AddressCard';
import MuiContainer from '@/components/shared/MuiContainer';
import { Add } from '@mui/icons-material';
import AddressModal from './components/AddressModal';
import { useAccountAddressContext } from '@/contexts/AccountAddress';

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
		setAddressModalData(initialStateAddressInterface);
	};

	const handleEditModal = (id: number) => {
		setAddressModalData(addressess.find(address => address.id === id) || initialStateAddressInterface);
		setAddressModal(true);
	};

	const handleDelete = (id: number) => {
		removeAddress(id);
		handleCloseAddressModal();
	};
	return (
		<MuiContainer>
			<AddressModal open={addressModal} address={addressModalData} onClose={handleCloseAddressModal} />
			<Box display="flex" justifyContent="end" marginBottom={2}>
				<Button variant="contained" color="primary" onClick={openAddressModal}>
					<Add />
					Novo Endereço
				</Button>
			</Box>
			<Grid container spacing={2}>
				{addressess.map(address => (
					<Grid item xs={12} md={6} lg={6} key={address.id}>
						<AddressCard address={address} onEditModal={handleEditModal} onDelete={handleDelete} />
					</Grid>
				))}
			</Grid>
		</MuiContainer>
	);
};

export default Address;
