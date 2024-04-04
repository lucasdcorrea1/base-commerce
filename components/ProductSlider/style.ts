import { Button, Typography } from '@mui/material';
import MuiContainer from '../shared/MuiContainer';
import { styled } from '@mui/material/styles';

export const MuiTypography = styled(Typography)`
	padding: 12px 0;
	display: flex;
	justify-content: space-between;
`;

export const MuiButton = styled(Button)`
	&& {
		color: black;
		text-transform: none;
		font-weight: 300;
	}
	padding: 12px 0;
`;
export const MuiContainerBody = styled(MuiContainer)`
	&& {
		padding: 0;
	}
`;

export const MuiContainerPadding = styled(MuiContainer)`
	&& {
		padding: 18px 16px 0 16px;
	}
`;
