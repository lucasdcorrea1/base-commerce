import { Box, Button, Paper, Typography } from '@mui/material';

import { styled } from '@mui/material/styles';
import { PaperProps } from '@mui/material/Paper';

interface CustomPaperProps extends PaperProps {
	src?: string;
}

export const MuiPaper = styled(Paper)<CustomPaperProps>`
	display: flex;
	justify-content: center;
	border-radius: 0;
	min-height: 360px;
	padding: 18px 16px 0 16px;
	background-size: cover;
	background-position: center;
	background-color: black;
	/* ${({ src }) => src && `background-image: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${src});`} */
`;

export const MuiBox = styled(Box)``;
export const MuiTypographyTitle = styled(Typography)``;
export const MuiTypographySubtitle = styled(Typography)`
	margin-top: 8px;
`;
export const MuiTypographyDescription = styled(Typography)`
	margin-top: 8px;
`;
export const MuiButton = styled(Button)`
	text-transform: none;
	border-radius: 0;
	font-weight: 200;
	margin-top: 8px;
`;
