import React, { useEffect, useState } from 'react';

import { Box, Button, Grid, Paper, TextField, Typography, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import MuiContainer from '@/components/shared/MuiContainer';
import { signOut, useSession } from 'next-auth/react';
import { toMoney } from '@/utils/mask';
import { useRouter } from 'next/router';
import AddressCard from '@/components/Account/Address/components/AddressCard';
import { useAccountAddressContext } from '@/contexts/AddressContext';
import { AccountInterface, AddressInterface, initialStateAddressInterface } from '@/models/AddressInterface';
import { useCheckoutContext } from '@/contexts/CheckoutContext';
import { Done } from '@mui/icons-material';

const CheckoutIndexPage = () => {
	const { data } = useSession();

	const { checkoutItems, checkoutShipping, getVoucher, getTotalPrice, getSubTotalPrice, createPayment } = useCheckoutContext();
	const { addressess, removeAddress } = useAccountAddressContext();
	const router = useRouter();
	const [state, setState] = useState('');
	const { name, email } = data?.user || {};
	const theme = useTheme();

	const [details, setDetails] = useState<AccountInterface>({
		name: name || '',
		email: email || '',
		cpf: '',
		rg: '',
		sexo: '',
		dataNascimento: '',
		telefone: '',
		telefoneAdicional: '',
	});

	useEffect(() => {
		setDetails(prev => ({
			...prev,
			name: name || prev.name,
			email: email || prev.email,
		}));
	}, [name, email]);

	const handleInputChange = (field: string, value: string) => {
		setDetails(prev => ({ ...prev, [field]: value }));
	};

	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	const handleState = (state: string) => {
		setState(state);

		if (state === 'logout') signOut();
	};

	const handleProductPages = () => {
		router.push('/product');
	};

	const handleCheckout = () => {
		createPayment();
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
			<MuiContainer>
				<Typography variant="h2" fontWeight={800}>
					Checkout
				</Typography>
			</MuiContainer>

			<MuiContainer>
				<Grid spacing={2} container xs={12} display="flex" flexDirection="row-reverse">
					<Grid item xs={12} lg={4}>
						<Paper sx={{ padding: 2 }}>
							<Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
								<Typography variant="subtitle2">Sub total</Typography>
								<Typography variant="subtitle1" fontWeight={700}>
									{toMoney(getSubTotalPrice())}
								</Typography>
							</Box>
							{getVoucher().name != '' && (
								<Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
									<Typography variant="subtitle2" display="flex" alignItems="center" gap={1}>
										Desconto
										<Typography color="primary" variant="subtitle2" fontWeight={700} fontSize={10}>
											({getVoucher().name} - {getVoucher().quantity}%)
										</Typography>
									</Typography>
									<Typography color="error" variant="subtitle1" fontWeight={700}>
										- {toMoney((getSubTotalPrice() * getVoucher().quantity) / 100)}
									</Typography>
								</Box>
							)}
							<Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
								<Typography variant="subtitle2">Frete {checkoutShipping.type}</Typography>
								<Typography variant="subtitle1" fontWeight={700}>
									{toMoney(checkoutShipping.price)}
								</Typography>
							</Box>

							<Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
								<Typography variant="subtitle2">Total</Typography>
								<Typography variant="subtitle1" fontWeight={700} fontSize={18}>
									{toMoney(getTotalPrice())}
								</Typography>
							</Box>
						</Paper>
					</Grid>
					{/* {!isLargeScreen && <Box padding={2}>a</Box>} */}
					<Grid item xs={12} lg={8}>
						<Paper sx={{ padding: 2, marginTop: isLargeScreen ? 0 : 2 }}>
							<Typography variant="subtitle2" fontWeight={700}>
								Dados para faturamento
							</Typography>

							<Grid container spacing={2} marginTop={2}>
								<Grid item xs={12}>
									<TextField fullWidth required value={details.name} label="Nome Completo" />
								</Grid>
								<Grid item xs={12}>
									<TextField fullWidth disabled value={details.email} label="E-mail" />
								</Grid>
								<Grid item xs={12}>
									<TextField fullWidth required value={details.cpf} onChange={e => handleInputChange('cpf', e.target.value)} label="CPF" />
								</Grid>
								<Grid item xs={12}>
									<TextField
										fullWidth
										required
										value={details.dataNascimento}
										onChange={e => handleInputChange('dataNascimento', e.target.value)}
										label="Data de Nascimento"
									/>
								</Grid>
								<Grid item xs={12}>
									<TextField
										fullWidth
										required
										value={details.telefone}
										onChange={e => handleInputChange('telefone', e.target.value)}
										label="Telefone"
									/>
								</Grid>
							</Grid>
						</Paper>
						<Box display="flex" flexDirection="column" gap={2} paddingTop={2}>
							<Button fullWidth variant="contained" onClick={handleCheckout}>
								Finalizar compra
							</Button>
						</Box>
					</Grid>
				</Grid>
			</MuiContainer>
		</>
	);
};

export default CheckoutIndexPage;
