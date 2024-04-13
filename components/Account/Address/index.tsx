import React, { useState } from 'react';
import { Box, Button, Grid } from '@mui/material';
import AddressCard from './components/AddressCard';
import MuiContainer from '@/components/shared/MuiContainer';
import { Add } from '@mui/icons-material';
import AddressModal from './components/AddressModal';

export interface AddressInterface {
	id: number;
	responsabily: string;
	cep: string;
	address: string;
	number: string;
	district: string;
	complement: string;
	city: string;
	state: string;
}

interface AddressProps {
	address: AddressInterface;
	open: boolean;
	onClose: () => void;
	onEditModal: (id: string) => number;
}

const Address: React.FC<AddressProps> = () => {
	const initialStateAddressInterface = {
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

	const [addressModalData, setAddressModalData] = useState<AddressInterface>(initialStateAddressInterface);

	const listAddresses: AddressInterface[] = [
		{
			id: 1,
			responsabily: 'Kaio Felipe G Lazaro',
			cep: '12345-678',
			address: 'Rua do Endereço',
			number: '123',
			district: 'Bairro',
			complement: 'Complemento',
			city: 'Cidade',
			state: 'Estado',
		},
		{
			id: 2,
			responsabily: 'Kaio Felipe G Lazaro',
			cep: '12345-678',
			address: 'Rua do Endereço',
			number: '123',
			district: 'Bairro',
			complement: 'Complemento',
			city: 'Cidade',
			state: 'Estado',
		},
	];

	const [addressModal, setAddressModal] = useState<boolean>(true);
	const openAddressModal = () => setAddressModal(true);
	const handleCloseAddressModal = () => {
		setAddressModal(false);
		setAddressModalData(initialStateAddressInterface);
	};

	const handleEditModal = (id: number) => {
		setAddressModalData(listAddresses.find(address => address.id === id) || initialStateAddressInterface);
		setAddressModal(true);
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
				{listAddresses.map(address => (
					<Grid item xs={12} md={6} lg={6} key={address.id}>
						<AddressCard address={address} onEditModal={handleEditModal} />
					</Grid>
				))}
			</Grid>
		</MuiContainer>
	);
};

export default Address;
