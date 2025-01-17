import { Box, Paper, Typography } from '@mui/material';
import Image from 'next/image';
import { styled } from '@mui/material/styles';

export const MuiPaper = styled(Paper)`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	align-items: center;
	padding: 32px;
	height: 450px;
	position: relative;
`;

export const TitleCarousel = styled(Typography)``;

export const DescriptionCarousel = styled(Typography)`
	text-align: center;
`;

export const MuiContainer = styled(Box)`
	flex-grow: 1;
	width: 100%;
	position: relative;
`;

export const MuiImage = styled(Image)``;
