import { styled } from '@mui/material/styles';
import { Box, Drawer, Fab } from '@mui/material';

export const MuiFab = styled(Fab)`
	position: fixed;
	bottom: 10px;
	right: 10px;
	text-transform: none;
`;

export const MuiDrawer = styled(Drawer)`
	display: flex;

	& .MuiDrawer-paper {
		border-top-left-radius: 24px;
		border-top-right-radius: 24px;
		position: fixed;
		padding: 12px;
		padding-top: 24px;
		top: 88px;
		height: calc(100% - 88px);
		width: 100%;
	}
`;

export const MuiBox = styled(Box)``;
