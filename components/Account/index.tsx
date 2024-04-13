import React, { useEffect, useState } from 'react';
import { IconButton, Box, Typography, Paper, MenuItem, Grid, useMediaQuery } from '@mui/material';
import { ArrowBack, HomeOutlined, LogoutOutlined, PersonOutlineOutlined, ShoppingBagOutlined } from '@mui/icons-material';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from '@mui/material/styles';

import Address from '@/components/Account/Address';
import Orders from './Orders';
import AccountDetails from './AccountDetails';

const SectionHeader = ({ title, onBack, showButton }: any) => (
	<Box sx={{ padding: '12px' }} display="flex" alignItems="center" gap="6px">
		{showButton && (
			<IconButton onClick={onBack}>
				<ArrowBack />
			</IconButton>
		)}
		<Typography variant="h6" fontWeight={800}>
			{title}
		</Typography>
	</Box>
);

const Account = () => {
	const { data: sessionData } = useSession();
	const [state, setState] = useState('');
	const theme = useTheme();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	const sections: { [key: string]: React.ReactNode } = {
		account: (
			<>
				<SectionHeader title="Minha Conta" onBack={() => setState('')} showButton={!isLargeScreen} />
				<AccountDetails />
			</>
		),
		address: (
			<>
				<SectionHeader title="Endereço" onBack={() => setState('')} showButton={!isLargeScreen} />
				<Address />
			</>
		),
		orders: (
			<>
				<SectionHeader title="Pedidos" onBack={() => setState('')} showButton={!isLargeScreen} />
				<Orders />
			</>
		),
	};

	const handleStateChange = (newState: string) => {
		if (newState === 'logout') {
			signOut();
		} else {
			setState(newState);
		}
	};

	useEffect(() => {
		isLargeScreen && setState('account');
	}, [isLargeScreen]);
	const menu = (
		<Box>
			<MenuItem onClick={() => handleStateChange('account')}>
				<Typography display="flex" alignItems="center" variant="subtitle2" fontWeight={500} gap={1}>
					<PersonOutlineOutlined fontSize="small" />
					Minha Conta
				</Typography>
			</MenuItem>
			<MenuItem onClick={() => handleStateChange('address')}>
				<Typography display="flex" alignItems="center" variant="subtitle2" fontWeight={500} gap={1}>
					<HomeOutlined fontSize="small" />
					Meus Endereços
				</Typography>
			</MenuItem>
			<MenuItem onClick={() => handleStateChange('orders')}>
				<Typography display="flex" alignItems="center" variant="subtitle2" fontWeight={500} gap={1}>
					<ShoppingBagOutlined fontSize="small" />
					Meus Pedidos
				</Typography>
			</MenuItem>
			<MenuItem onClick={() => handleStateChange('logout')}>
				<Typography color="red" display="flex" alignItems="center" variant="subtitle2" fontWeight={500} gap={1}>
					<LogoutOutlined fontSize="small" />
					Sair
				</Typography>
			</MenuItem>
		</Box>
	);

	return (
		<Grid container spacing={2}>
			{isLargeScreen && (
				<Grid item xs={12} sm={3}>
					<Paper elevation={0}>
						<Box sx={{ padding: '12px' }} display="flex" alignItems="center" gap="6px">
							<IconButton>
								<PersonOutlineOutlined />
							</IconButton>
							<Typography variant="h6" fontWeight={800}>
								Gerenciar Conta
							</Typography>
						</Box>
						{menu}
					</Paper>
				</Grid>
			)}
			<Grid item xs={12} sm={isLargeScreen ? 9 : 12}>
				<Paper elevation={0}>
					{isLargeScreen || state === '' ? (
						<>
							{!isLargeScreen && <SectionHeader title="Gerenciar Conta" onBack={() => setState('')} />}
							{sections[state] || menu}
						</>
					) : (
						<>
							<SectionHeader title={state.charAt(0).toUpperCase() + state.slice(1)} onBack={() => setState('')} />
							{sections[state]}
						</>
					)}
				</Paper>
			</Grid>
		</Grid>
	);
};

export default Account;
