import React from 'react';

import { Box, Typography } from '@mui/material';

import { OrderProvider } from '@/contexts/OrderContext';
import MuiContainer from '@/components/shared/MuiContainer';
import Account from '@/components/shared/Account';

import { useSession } from 'next-auth/react';

const AccountIndex = () => {
	const { data } = useSession();
	const { name } = data?.user || {};

	return (
		<OrderProvider>
			<MuiContainer>
				<Box paddingBottom={2}>
					<Typography variant="subtitle2">Bem-vindo(a),</Typography>
					<Typography variant="h6" fontWeight={800}>
						{name}
					</Typography>
				</Box>
				<Account />
			</MuiContainer>
		</OrderProvider>
	);
};

export default AccountIndex;
