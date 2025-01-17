import { styled } from '@mui/material/styles';
import { Box, Drawer, Fab, Paper } from '@mui/material';
import Image from 'next/image';

export const MuiFab = styled(Fab)`
	position: fixed;
	bottom: 10px;
	right: 10px;
	text-transform: none;
`;

export const MuiDrawer = styled(Drawer)`
	display: flex;

	& .MuiDrawer-paper {
		border-top-left-radius: 24px;
		border-top-right-radius: 24px;
		position: fixed;
		padding: 12px;
		padding-top: 24px;
		top: 88px;
		height: calc(100% - 88px);
		width: 100%;
	}
`;

export const MuiBox = styled(Box)``;

export const MuiPaper = styled(Paper)`
	margin-top: 20%;
	border-radius: 24px;
	height: 90%;
	padding: 12px;
`;

export const ColorButton = styled(Box)<{ bgcolor: string; selected: boolean }>`
	width: 40px;
	height: 40px;
	border-radius: 50%;
	cursor: pointer;
	background-color: ${({ bgcolor }) => bgcolor};
	border: ${({ selected }) => (selected ? '3px solid #000' : '1px solid #ccc')};
	transition: border 0.3s ease;

	&:hover {
		border-color: #000;
	}
`;

export const LabelPreview = styled(Box)<{ bgcolor: string; width: number; height: number }>`
	background-color: ${({ bgcolor }) => bgcolor};
	width: ${({ width }) => `${width}px`};
	height: ${({ height }) => `${height}px`};
	border-radius: 8px;
	margin-top: 20px;
	display: flex;
	align-items: center;
	justify-content: center;
	color: white;
	font-size: 18px;
`;

export const MuiImage = styled(Image)``;
