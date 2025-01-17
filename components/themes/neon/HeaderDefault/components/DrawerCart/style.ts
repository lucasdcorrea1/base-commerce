import { Box, Button, Container, Drawer, IconButton, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const MuiBoxtitle = styled(Box)`
	padding: 24px;
	display: flex;
	justify-content: space-between;
	min-width: 330px;
	align-items: center;
`;

export const MuiBox = styled(Box)`
	display: flex;
	gap: 4px;
	align-items: center;
`;

export const MuiBoxActions = styled(Box)`
	bottom: 0;
	position: absolute;
	display: flex;
	flex-direction: column;
	justify-content: center;
	width: 100%;
	padding: 24px;
	gap: 12px;
`;
export const MuiDrawer = styled(Drawer)`
	& .MuiDrawer-paper {
		width: 30%;
		display: grid;
		grid-template-rows: 0.1fr 1fr 0.35fr;
	}

	@media (max-width: 600px) {
		& .MuiDrawer-paper {
			width: 80%;
		}
	}
`;
export const MuiContainer = styled(Container)`
	overflow: auto;
`;

export const MuiTypograpyhy = styled(Typography)``;

export const MuiButton = styled(Button)`
	text-transform: none;
`;

export const MuiIconButton = styled(IconButton)``;

export const MuiBoxCartEmpty = styled(Box)`
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 4px;
	align-items: center;
`;

export const CartEmpty = styled('div')`
	width: 100%;
	text-align: center;
	font-size: 18px;
	font-weight: 700;
`;
