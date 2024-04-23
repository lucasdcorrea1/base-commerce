import React from 'react';

import { Box, Button, Typography } from '@mui/material';

import MuiContainer from '@/components/shared/MuiContainer';
import { useRouter } from 'next/router';

const OrderCreatedPage = () => {
	const router = useRouter();

	const handleProductPage = () => {
		router.push('/product');
	};

	return (
		<MuiContainer>
			<Box display="flex" alignItems="center" flexDirection="column" justifyContent="center" width="100%" height={400}>
				<Typography display="flex" variant="subtitle1" fontWeight={400}>
					Pedido
					<Typography variant="subtitle1" fontWeight={700}>
						#04214
					</Typography>
					criado com sucesso
				</Typography>
				<Button onClick={handleProductPage} variant="contained" color="secondary">
					Continuar comprando
				</Button>
			</Box>
		</MuiContainer>
	);
};

export default OrderCreatedPage;
