import { Box, Paper, Typography } from '@mui/material';
import Image from 'next/image';
import styled from 'styled-components';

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

export const TitleCarousel = styled(Typography).attrs({ variant: 'h4', gutterBottom: true })``;

export const DescriptionCarousel = styled(Typography).attrs({ variant: 'subtitle1', gutterBottom: true })`
	text-align: center;
`;

export const MuiContainer = styled(Box)`
	flex-grow: 1;
	width: 100%;
	position: relative;
`;

export const MuiImage = styled(Image)``;
