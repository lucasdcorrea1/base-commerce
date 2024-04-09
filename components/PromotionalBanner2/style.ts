import { Box, Button, Paper, Typography } from '@mui/material';

import { styled } from '@mui/material/styles';
import { PaperProps } from '@mui/material/Paper';

interface CustomPaperProps extends PaperProps {
	src?: string;
}

export const MuiPaper = styled(Paper)<CustomPaperProps>`
	display: flex;
	justify-content: start;

	border-radius: 0;
	min-height: 260px;
	margin-bottom: 12px;
	padding: 18px 16px 0 64px;
	background-repeat: no-repeat;
	background-position: right top;
	${({ src }) => src && `background-image: linear-gradient(to right, rgb(255, 255, 255) 75%, transparent) , url(${src});`}
`;

export const MuiBox = styled(Box)`
	width: ${({ theme }) => (theme.breakpoints.up('lg') ? '100%' : '40%')};
`;
export const MuiTypographyTitle = styled(Typography)`
	color: #000;
`;
export const MuiTypographySubtitle = styled(Typography)`
	margin-top: 8px;
	color: #000;
`;

export const MuiButton = styled(Button)`
	color: #25d366;
	display: flex;
	align-items: center;

	width: ${({ theme }) => (theme.breakpoints.up('lg') ? '100%' : '40%')};
	text-transform: none;
	border-radius: 0;
	font-weight: 200;
	max-width: 240px;
	margin-top: 8px;
`;
