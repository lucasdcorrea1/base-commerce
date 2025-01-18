import React, { useEffect, useState } from 'react';

import {
	Box,
	Button,
	Collapse,
	Divider,
	FormControl,
	Grid,
	InputLabel,
	MenuItem,
	Paper,
	Select,
	SelectChangeEvent,
	TextField,
	Typography,
	List,
	ListItemButton,
	ListItemIcon,
	ListItemText,
} from '@mui/material';

import { toMoney } from '@/utils/mask';
import { useRouter } from 'next/router';

import { CreditCard, Pix, Receipt } from '@mui/icons-material';

import MuiContainer from '@/components/shared/MuiContainer';

import { signOut } from 'next-auth/react';

import { useCartContext } from '@/contexts/CartContext';
import { useAccountAddressContext } from '@/contexts/AddressContext';
import { usePaymentContext } from '@/contexts/PaymentContext';

import { AddressInterface, initialStateAddressInterface } from '@/models/AddressInterface';
import { useCheckoutContext } from '@/contexts/CheckoutContext';

const PaymentPage = () => {
	// const { data } = useSession();
	// const { createCheckout } = useCartContext();
	const { checkoutShipping, getTotalPrice, getSubTotalPrice, getVoucher, createOrder } = useCheckoutContext();
	const { addressess, removeAddress } = useAccountAddressContext();
	const router = useRouter();
	const [state, setState] = useState('');

	const [selectedIndex, setSelectedIndex] = React.useState<string>('credit');

	const handleListItemClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>, index: string) => {
		setSelectedIndex(index);
	};

	const handleState = (state: string) => {
		setState(state);

		if (state === 'logout') signOut();
	};

	const handleProductPages = () => {
		router.push('/product');
	};

	const handleOrder = () => {
		createOrder();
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

	const isSelectedCredit = () => selectedIndex === 'credit';
	const isSelectedDebit = () => selectedIndex === 'debit';
	const isSelectedBoleto = () => selectedIndex === 'boleto';
	const isSelectedPix = () => selectedIndex === 'pix';

	const [stallments, setStallments] = React.useState('');

	const handleChange = (event: SelectChangeEvent) => {
		setStallments(event.target.value);
	};

	const parcelasMock = [
		{ numero: 1, valor: (getTotalPrice() + 29.9) / 1, comJuros: false },
		{ numero: 2, valor: (getTotalPrice() + 29.9) / 2, comJuros: false },
		{ numero: 3, valor: (getTotalPrice() + 29.9) / 3, comJuros: false },
		{ numero: 4, valor: (getTotalPrice() + 29.9) / 4, comJuros: false },
		{ numero: 5, valor: ((getTotalPrice() + 29.9) / 5) * 1.02, comJuros: true }, // Supondo juros de 2% para exemplo
		{ numero: 6, valor: ((getTotalPrice() + 29.9) / 6) * 1.04, comJuros: true },
		{ numero: 7, valor: ((getTotalPrice() + 29.9) / 7) * 1.08, comJuros: true },
	];

	return (
		<MuiContainer>
			<Typography variant="h5" fontWeight={800}>
				Pagamento
			</Typography>

			<Grid marginTop={2} container columnSpacing={2} xs={12} display="flex" flexDirection="row-reverse">
				<Grid item xs={12} lg={4}>
					<Paper elevation={0} sx={{ padding: 2 }}>
						<Box display="flex" flexDirection="column">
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
						</Box>
					</Paper>
				</Grid>
				<Grid item xs={12} lg={8}>
					<Paper elevation={0} sx={{ padding: 2 }}>
						<Typography variant="subtitle2" fontWeight={700}>
							Forma de Pagamento
						</Typography>
						<Box sx={{ width: '100%', bgcolor: 'background.paper' }}>
							<List component="nav" aria-label="main mailbox folders">
								<ListItemButton selected={isSelectedCredit()} onClick={event => handleListItemClick(event, 'credit')}>
									<ListItemIcon>
										<CreditCard />
									</ListItemIcon>
									<ListItemText primary="Cartão de Crédito" />
								</ListItemButton>
								<Collapse in={isSelectedCredit()} timeout="auto" unmountOnExit>
									<List component="div" disablePadding>
										<MuiContainer>
											<Typography variant="subtitle1" fontWeight={700} marginBottom={1}>
												Cartão de Crédito
											</Typography>
											<Grid container spacing={2} xs={12}>
												<Grid item xs={8}>
													<TextField fullWidth label="Número do Cartão" />
												</Grid>
												<Grid item xs={4}>
													<TextField fullWidth label="Data de Expiração" />
												</Grid>
												<Grid item xs={8}>
													<TextField fullWidth label="Nome do Titular" />
												</Grid>
												<Grid item xs={4}>
													<TextField fullWidth label="CVV" />
												</Grid>
												<Grid item xs={12}>
													<FormControl fullWidth>
														<InputLabel id="demo-select-small-label">Parcelas</InputLabel>
														<Select
															labelId="demo-select-small-label"
															id="demo-select-small"
															value={stallments}
															label="Parcelas"
															onChange={handleChange}
														>
															<MenuItem value="">
																<em>Selecione uma parcela</em>
															</MenuItem>
															{parcelasMock.map(parcela => (
																<MenuItem key={parcela.numero} value={parcela.numero}>
																	<Typography display="flex" gap={1} variant="subtitle1">
																		{parcela.numero}x<Typography variant="subtitle1">{toMoney(parcela.valor)}</Typography>
																		{parcela.comJuros && (
																			<Typography variant="subtitle2" fontSize={12} fontWeight={800}>
																				c/ juros ({toMoney(parcela.valor * parcela.numero)})
																			</Typography>
																		)}
																	</Typography>
																</MenuItem>
															))}
														</Select>
													</FormControl>
												</Grid>
											</Grid>
										</MuiContainer>
									</List>
								</Collapse>
								<ListItemButton selected={isSelectedDebit()} onClick={event => handleListItemClick(event, 'debit')}>
									<ListItemIcon>
										<CreditCard />
									</ListItemIcon>
									<ListItemText primary="Cartão de Débito" />
								</ListItemButton>
								<Collapse in={isSelectedDebit()} timeout="auto" unmountOnExit>
									<List component="div" disablePadding>
										<MuiContainer>
											<Typography variant="subtitle1" fontWeight={700} marginBottom={1}>
												Cartão de Débito
											</Typography>
											<Grid container spacing={2} xs={12}>
												<Grid item xs={8}>
													<TextField fullWidth label="Número do Cartão" />
												</Grid>
												<Grid item xs={4}>
													<TextField fullWidth label="Data de Expiração" />
												</Grid>
												<Grid item xs={8}>
													<TextField fullWidth label="Nome do Titular" />
												</Grid>
												<Grid item xs={4}>
													<TextField fullWidth label="CVV" />
												</Grid>
											</Grid>
										</MuiContainer>
									</List>
								</Collapse>
								<ListItemButton selected={isSelectedBoleto()} onClick={event => handleListItemClick(event, 'boleto')}>
									<ListItemIcon>
										<Receipt />
									</ListItemIcon>
									<ListItemText primary="Boleto" />
								</ListItemButton>

								<ListItemButton selected={isSelectedPix()} onClick={event => handleListItemClick(event, 'pix')}>
									<ListItemIcon>
										<Pix />
									</ListItemIcon>
									<ListItemText primary="Pix" />
								</ListItemButton>
							</List>
						</Box>
					</Paper>
					<Box display="flex" flexDirection="column" gap={2} paddingTop={2}>
						<Button disableElevation fullWidth variant="contained" onClick={handleOrder}>
							Finalizar compra
						</Button>
					</Box>{' '}
				</Grid>
			</Grid>
		</MuiContainer>
	);
};

export default PaymentPage;
