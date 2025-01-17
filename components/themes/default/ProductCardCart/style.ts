import { Box, Button, Grid, Paper, Typography } from '@mui/material';
import Image from 'next/image';
import { styled } from '@mui/material/styles';

export const MuiPaper = styled(Paper)`
	display: flex;
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
	padding: 10px;
	position: relative;
	border-bottom: 1px solid rgba(0, 0, 0, 0.1);
`;

export const TitleProduct = styled(Typography)`
	text-align: start;
	line-height: 1.25;
	margin-bottom: 8px;
	overflow: hidden;
	-webkit-text-decoration: none;
	text-decoration: none;
	text-overflow: ellipsis;
	width: 100%;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	word-wrap: break-word;
	display: -webkit-box;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: normal;
`;

export const PriceCounter = styled(Typography)`
	text-align: center;
	font-size: 12px;
`;

export const PriceProduct = styled(Typography)`
	text-align: center;
	font-size: 16px;
`;

export const MuiContainer = styled(Box)``;

export const MuiGrid = styled(Grid)``;

export const MuiTypography = styled(Typography)``;

export const MuiImage = styled(Image)`
	position: inherit !important;
`;

export const MuiIconButtonQuantity = styled(Button)`
	width: 20px;
	height: 20px;
	min-width: 20px;
	border-radius: 20px;
	margin: 0;
	padding: 14px;
	position: relative !important;

	span {
		overflow: hidden;
		pointer-events: none;
		position: absolute;
		z-index: 0;
		inset: 0px;
		border-radius: inherit;
	}
`;
