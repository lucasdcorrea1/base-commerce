import React, { useEffect, useState } from 'react';

import { Box, Button, Divider, Paper, TextField, Typography } from '@mui/material';

import MuiContainer from '@/components/shared/MuiContainer';
import { signOut, useSession } from 'next-auth/react';
import { useCartContext } from '@/contexts/CartContext';
import ProductCardCart from '@/components/ProductCardCart';
import { toMoney } from '@/utils/mask';
import { useRouter } from 'next/router';

const CartPage = () => {
	const { data } = useSession();
	const { cartItems, getTotalPrice, createCheckout } = useCartContext();
	const router = useRouter();
	const [state, setState] = useState('');
	const { name } = data?.user || {};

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
	return (
		<>
			<Box paddingBottom={2}>
				{/* <Typography variant="subtitle2">Bem-vindo(a),</Typography> */}
				<Typography variant="h2" fontWeight={800}>
					Carrinho
				</Typography>
			</Box>
			<Paper elevation={0}>
				<MuiContainer>
					{cartItems.map(product => (
						<ProductCardCart id={product.id} src={product.src} title={product.title} price={product.price} />
					))}
				</MuiContainer>
			</Paper>
			<MuiContainer>
				<Paper sx={{ padding: 2 }}>
					<Box display="flex" gap={2}>
						<Typography variant="subtitle2">Total</Typography>
						<Typography variant="subtitle1" fontWeight={700}>
							{toMoney(getTotalPrice())}
						</Typography>
					</Box>
					<Box paddingTop={1} display="flex" flexDirection="column" gap={2}>
						<Typography variant="subtitle2" fontWeight={700}>
							Comentário adicional
						</Typography>
						<TextField fullWidth multiline minRows={5} />
						<TextField fullWidth label="Cupom" />
						<Button fullWidth>Aplicar Cupom</Button>
					</Box>
					<Divider />
					<Box display="flex" flexDirection="column" gap={2} paddingTop={2}>
						<Typography variant="subtitle2" fontWeight={700}>
							Calcular Frete
						</Typography>
						<TextField fullWidth label="CEP" />
					</Box>
					<Box display="flex" flexDirection="column" gap={2} paddingTop={2}>
						<Button fullWidth variant="outlined" onClick={handleProductPages}>
							Continuar comprando
						</Button>
						<Button fullWidth variant="contained" onClick={handleCheckout}>
							Finalizar compra
						</Button>
					</Box>
				</Paper>
			</MuiContainer>
		</>
	);
};

export default CartPage;
