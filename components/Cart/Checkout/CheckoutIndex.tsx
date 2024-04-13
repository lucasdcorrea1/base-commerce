import React, { useEffect, useState } from 'react';

import { Box, Button, Divider, Grid, Paper, TextField, Typography } from '@mui/material';

import MuiContainer from '@/components/shared/MuiContainer';
import { signOut, useSession } from 'next-auth/react';
import { useCartContext } from '@/contexts/CartContext';

import { toMoney } from '@/utils/mask';
import { useRouter } from 'next/router';
import AddressCard from '@/components/Account/Address/components/AddressCard';
import { useAccountAddressContext } from '@/contexts/AddressContext';
import { AddressInterface, initialStateAddressInterface } from '@/models/AddressInterface';
import { useCheckoutContext } from '@/contexts/CheckoutContext';

const CheckoutIndexPage = () => {
	const { data } = useSession();
	const { createCheckout } = useCartContext();
	const { getTotalPrice } = useCheckoutContext();
	const { addressess, removeAddress } = useAccountAddressContext();
	const router = useRouter();
	const [state, setState] = useState('');
	const { name } = data?.user || {};

	console.log(addressess);
	const handleState = (state: string) => {
		setState(state);

		if (state === 'logout') signOut();
	};

	const handleProductPages = () => {
		router.push('/product');
	};

	const handleCheckout = () => {
		createCheckout();
	};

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
		<>
			<Box padding={2}>
				<Typography variant="h2" fontWeight={800}>
					Checkout
				</Typography>
			</Box>
			<Paper elevation={0}></Paper>
			<MuiContainer>
				<Paper sx={{ padding: 2 }}>
					<Box display="flex" alignItems="center" gap={2}>
						<Typography variant="subtitle2">Total</Typography>
						<Typography variant="subtitle1" fontWeight={700}>
							{toMoney(getTotalPrice())}
						</Typography>
					</Box>
					<Box display="flex" alignItems="center" gap={2}>
						<Typography variant="subtitle2">Frete</Typography>
						<Typography variant="subtitle1" fontWeight={700}>
							{toMoney(29.9)}
						</Typography>
					</Box>
					<Box display="flex" alignItems="center" gap={2}>
						<Typography variant="subtitle2">Desconto</Typography>
						<Typography variant="subtitle1" fontWeight={700}>
							-
						</Typography>
					</Box>
					<Divider />
					<Box display="flex" alignItems="center" gap={2}>
						<Typography variant="h6" fontWeight={800}>
							{toMoney(getTotalPrice() + 29.9)}
						</Typography>
					</Box>
					<Box display="flex" flexDirection="column" gap={2} paddingTop={2}>
						<TextField fullWidth label="Cupom" />
						<Button fullWidth>Aplicar Cupom</Button>
					</Box>
				</Paper>
			</MuiContainer>

			<MuiContainer>
				<Paper sx={{ padding: 2 }}>
					<Typography variant="subtitle2" fontWeight={700}>
						Endereço de entrega
					</Typography>
					{addressess.map(address => (
						<Grid item xs={12} md={6} lg={6} key={address.id}>
							<AddressCard address={address} onEditModal={handleEditModal} onDelete={handleDeleteConfirmModal} />
						</Grid>
					))}
				</Paper>
				<Box display="flex" flexDirection="column" gap={2} paddingTop={2}>
					<Button fullWidth variant="contained" onClick={handleCheckout}>
						Finalizar compra
					</Button>
				</Box>
			</MuiContainer>
		</>
	);
};

export default CheckoutIndexPage;
