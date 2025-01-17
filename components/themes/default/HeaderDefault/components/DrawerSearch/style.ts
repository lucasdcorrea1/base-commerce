import { Box, Button, Container, Drawer, IconButton, TextField, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const MuiDrawer = styled(Drawer)`
	& .MuiDrawer-paper {
		height: 100vh;
	}
`;

export const MuiBoxtitle = styled(Box)`
	padding: 12px 24px;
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
export const MuiBoxSearch = styled(Box)`
	display: flex;
	padding: 0 24px;
	align-items: center;
`;
export const MuiTextFieldSearch = styled(TextField)`
	& .MuiOutlinedInput-notchedOutline {
		border-top-right-radius: 0;
		border-bottom-right-radius: 0;

		border-top-left-radius: 12px;
		border-bottom-left-radius: 12px;
	}
`;

export const MuiButtonSearch = styled(Button)`
	text-transform: none;
	height: 100%;
	padding: 0 32px;

	& {
		border-top-left-radius: 0;
		border-bottom-left-radius: 0;

		border-top-right-radius: 12px;
		border-bottom-right-radius: 12px;
	}
`;

export const MuiTypograpyhy = styled(Typography)``;

export const MuiIconButton = styled(IconButton)``;
