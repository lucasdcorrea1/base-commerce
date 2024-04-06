import { Box, Button, Dialog, DialogContent, DialogTitle, IconButton, Paper, TextField, Typography } from '@mui/material';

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

export const MuiDialog = styled(Dialog)`
	right: 0;
	display: flex;
	justify-content: end;
`;

export const MuiDialogTitle = styled(DialogTitle)`
	right: 0;
	display: flex;
	justify-content: end;
`;

export const MuiDialogContent = styled(DialogContent)`
	display: flex;
	flex-direction: column;
	align-items: center;
`;

export const MuiBox = styled(Box)`
	gap: 12px;
	display: flex;
	text-align: center;
	justify-content: center;
	flex-direction: column;
	align-items: center;
	width: 70%;
`;
export const MuiTypography = styled(Typography)`
	color: #000;
	span {
		color: ${({ theme }) => theme.palette.primary.main};
	}
`;

export const MuiButton = styled(Button)`
	border-radius: 4px;
	font-weight: 500;
	height: 56px;
	margin-top: 8px;
`;

export const MuiIconButton = styled(IconButton)``;
export const MuiTextField = styled(TextField)`
	align-items: center;
`;
