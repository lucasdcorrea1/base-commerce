import { styled } from '@mui/material/styles';
import { Box, TextField } from '@mui/material';

export const MuiBox = styled(Box)`
	width: 100%;
	gap: 8px;
	display: flex;
	flex-direction: column;
	align-items: center;
`;

export const MuiTextField = styled(TextField)`
	&& {
		width: 40%;
		@media (max-width: 600px) {
			width: 80%;
		}
	}
`;

export const MuiGridEmptySpace = styled(Box)`
	height: 60vh;
`;
