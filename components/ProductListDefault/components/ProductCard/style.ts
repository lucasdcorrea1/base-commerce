import { Box, Button, Paper, Rating, Typography } from '@mui/material';
import Image from 'next/image';
import styled, { css } from 'styled-components';

export const MuiPaper = styled(Paper).attrs(props => ({
	...props,
}))`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	align-items: center;
	padding: 32px;
	height: 450px;
	position: relative;
`;

export const TitleProduct = styled(Typography).attrs({ variant: 'subtitle2', gutterBottom: true })``;

export const PriceProduct = styled(Typography).attrs({ variant: 'subtitle1', gutterBottom: true, fontWeight: 'bold' })``;

export const MuiRatting = styled(Rating).attrs({ precision: 0.5 })``;

export const MuiButton = styled(Button).attrs({ variant: 'outlined', disableElevation: true })`
	&& {
		color: #2b3445;
		border-color: #2b3445;
		margin: 16px;
		border-radius: 24px;
	}
`;

export const DescriptionCarousel = styled(Typography).attrs({ variant: 'subtitle1', gutterBottom: true })`
	text-align: center;
`;

export const MuiContainer = styled(Box)`
	flex-grow: 1;
	width: 100%;
	position: relative;
`;

export const MuiImage = styled(Image)``;
