import React from 'react';

import { MuiDrawer, MuiPaper } from './style';
import { Box } from '@mui/material';

type DrawerDefaultProps = {
	open: boolean;
	onClose: () => void;
};

const DrawerDefault = ({ open, onClose }: DrawerDefaultProps) => {
	return (
		<MuiDrawer open={open} onClose={onClose} anchor="left">
			<Box
				sx={{
					display: 'flex',
					flexWrap: 'wrap',
					width: '80%', // Aqui você define a largura para 80%
					// height: '100vh', // E aqui, se quiser que tome toda a altura da viewport
					'& > :not(style)': {
						m: 1,
						width: 128,
						height: 128,
					},
				}}
			>
				{/* Seu conteúdo aqui */}
				<MuiPaper />
			</Box>
		</MuiDrawer>
	);
};

export default DrawerDefault;
