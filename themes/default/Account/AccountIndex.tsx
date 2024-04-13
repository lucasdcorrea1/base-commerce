import React, { useEffect, useState } from 'react';

import { Box, IconButton, MenuItem, Paper, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { ArrowBack, HomeOutlined, LogoutOutlined, PersonOutlineOutlined, ShoppingBagOutlined } from '@mui/icons-material';

import { useProductContext } from '@/contexts/ProductContext';

import MuiContainer from '@/components/shared/MuiContainer';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import AccountDetails from '@/components/Account/AccountDetails';
import Address from '@/components/Account/Address';
import Orders from '@/components/Account/Orders';

const AccountIndex = () => {
	const { data } = useSession();

	const { name } = data?.user || {};

	const [state, setState] = useState('');

	const handleState = (state: string) => {
		setState(state);

		if (state === 'logout') signOut();
	};

	const handleBack = () => setState('');

	useEffect(() => {
		console.log(state);
	}, [state]);

	return (
		<MuiContainer>
			<Box paddingBottom={2}>
				<Typography variant="subtitle2">Bem-vindo(a),</Typography>
				<Typography variant="h6" fontWeight={800}>
					{name}
				</Typography>
			</Box>
			<Paper elevation={0}>
				{{
					account: (
						<>
							<Box sx={{ padding: '12px' }} display="flex" alignItems="center" gap="6px">
								<IconButton onClick={handleBack}>
									<ArrowBack />
								</IconButton>

								<Typography variant="h6" fontWeight={800}>
									Conta
								</Typography>
							</Box>
							<AccountDetails />
						</>
					),
					address: (
						<>
							<Box sx={{ padding: '12px' }} display="flex" alignItems="center" gap="6px">
								<IconButton onClick={handleBack}>
									<ArrowBack />
								</IconButton>
								<Typography variant="h6" fontWeight={800}>
									Endereço
								</Typography>
							</Box>
							<Address />
						</>
					),
					orders: (
						<>
							<Box sx={{ padding: '12px' }} display="flex" alignItems="center" gap="6px">
								<IconButton onClick={handleBack}>
									<ArrowBack />
								</IconButton>
								<Typography variant="h6" fontWeight={800}>
									Pedidos
								</Typography>
							</Box>
							<Orders />
						</>
					),
				}[state] || (
					<>
						<Box sx={{ padding: '12px' }} display="flex" alignItems="center" gap="6px">
							<IconButton>
								<PersonOutlineOutlined />
							</IconButton>

							<Typography variant="h6" fontWeight={800}>
								Minha Conta
							</Typography>
						</Box>
						<Box>
							<MenuItem onClick={() => handleState('account')}>
								<Typography display="flex" alignItems="center" variant="subtitle2" fontWeight={500} gap={1}>
									<PersonOutlineOutlined fontSize="small" />
									Cadastro
								</Typography>
							</MenuItem>
							<MenuItem onClick={() => handleState('address')}>
								<Typography display="flex" alignItems="center" variant="subtitle2" fontWeight={500} gap={1}>
									<HomeOutlined fontSize="small" />
									Endereços
								</Typography>
							</MenuItem>
							<MenuItem onClick={() => handleState('orders')}>
								<Typography display="flex" alignItems="center" variant="subtitle2" fontWeight={500} gap={1}>
									<ShoppingBagOutlined fontSize="small" />
									Meus Pedidos
								</Typography>
							</MenuItem>
							<MenuItem onClick={() => handleState('logout')}>
								<Typography color="red" display="flex" alignItems="center" variant="subtitle2" fontWeight={500} gap={1}>
									<LogoutOutlined fontSize="small" />
									Sair
								</Typography>
							</MenuItem>
						</Box>
					</>
				)}
			</Paper>

			{/* <AnimatedImage
				alt="banana"
				width={200}
				height={200}
				src="https://www.imagensempng.com.br/wp-content/uploads/2022/03/9721-1.png"
			></AnimatedImage> */}
		</MuiContainer>
	);
};

export default AccountIndex;
