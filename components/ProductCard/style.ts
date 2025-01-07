import { Box, Button, Paper, Rating, Typography } from '@mui/material';
import Image from 'next/image';
import { styled } from '@mui/material/styles';

export const MuiPaper = styled(Paper)`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	align-items: center;
	padding: 16px;
	height: 450px;
	position: relative;
`;

export const TitleProduct = styled(Typography)`
	text-align: center;
`;

export const PriceProduct = styled(Typography)`
	text-align: center;
`;

export const PriceDiscountProduct = styled(Typography)`
	text-align: center;
	margin: 0;
	text-decoration: line-through;
	&& {
		font-size: 12px;
	}
`;

export const MuiRatting = styled(Rating)``;

export const MuiButton = styled(Button)`
	&& {
		color: ${({ theme }) => (theme.palette.mode === 'dark' ? 'white' : theme.palette.primary.dark)};

		border-color: ${({ theme }) => (theme.palette.mode === 'dark' ? 'white' : theme.palette.primary.dark)};
		margin: 16px;
		border-radius: 24px;
	}

	${({ theme }) => theme.breakpoints.up('md')} {
		font-size: 12px;
	}
`;

export const MuiContainer = styled(Box)`
	flex-grow: 1;
	width: 100%;
	position: relative;
`;

export const MuiImage = styled(Image)``;
