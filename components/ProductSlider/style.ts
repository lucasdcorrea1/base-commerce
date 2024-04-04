import { Button, Typography } from '@mui/material';
import styled from 'styled-components';
import MuiContainer from '../shared/MuiContainer';

export const MuiTypography = styled(Typography).attrs({ variant: 'h5', fontWeight: '900' })`
	padding: 12px 0;
	display: flex;
	justify-content: space-between;
`;

export const MuiButton = styled(Button).attrs({ variant: 'text' })`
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
