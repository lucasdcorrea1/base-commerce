import React, { useEffect, useState } from 'react';

import { Box, Typography } from '@mui/material';

import MuiContainer from '@/components/shared/MuiContainer';
import { signOut, useSession } from 'next-auth/react';

import Account from '@/components/Account';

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
			<Account />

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
