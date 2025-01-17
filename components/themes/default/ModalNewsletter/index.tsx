import React from 'react';

import 'react-multi-carousel/lib/styles.css';

import { Close } from '@mui/icons-material';
import { MuiBox, MuiButton, MuiDialog, MuiDialogContent, MuiDialogTitle, MuiIconButton, MuiTextField, MuiTypography } from './style';

type ModalNewsletterProps = {
	open: boolean;
	onClose: () => void;
};

const ModalNewsletter = ({ open, onClose }: ModalNewsletterProps) => {
	const handleClose = () => {
		onClose();
	};

	return (
		<MuiDialog open={open} onClose={handleClose}>
			<MuiDialogTitle>
				<MuiIconButton onClick={handleClose}>
					<Close />
				</MuiIconButton>
			</MuiDialogTitle>
			<MuiDialogContent>
				<MuiBox>
					<MuiTypography variant="h6" fontWeight={600}>
						GANHE <span>20% DE DESCONTO</span>
					</MuiTypography>
					<MuiTypography variant="h4" fontWeight={700}>
						Cadastre em <span> NextJS </span>
					</MuiTypography>
					<MuiTypography variant="subtitle2" fontWeight={200}>
						Se inscreva nas nossas noticias para receber promoções exclusivas
					</MuiTypography>
					<MuiTextField fullWidth label="Digite seu e-mail" />
					<MuiButton disableElevation fullWidth variant="contained">
						Enviar
					</MuiButton>
				</MuiBox>
			</MuiDialogContent>
		</MuiDialog>
	);
};

export default ModalNewsletter;
