import { Box, Button, Typography } from '@mui/material';
import MuiContainer from '../../../shared/MuiContainer';
import { styled } from '@mui/material/styles';
import Image from 'next/image';

export const MuiTypography = styled(Typography)`
	padding: 12px 0;
	display: flex;
	align-items: center;
	justify-content: space-between;
`;

export const MuiButton = styled(Button)`
	&& {
		color: ${({ theme }) => (theme.palette.mode === 'dark' ? 'white' : theme.palette.primary.dark)};
		text-transform: none;
		font-weight: 300;
		padding: 12px;
	}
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

export const MuiImage = styled(Image)``;
