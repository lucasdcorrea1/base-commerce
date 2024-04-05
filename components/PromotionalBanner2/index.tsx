import React from 'react';

import 'react-multi-carousel/lib/styles.css';
import { MuiPaper, MuiBox, MuiTypographyTitle, MuiTypographySubtitle, MuiTypographyDescription, MuiButton } from './style';
import { WhatsApp } from '@mui/icons-material';

type PromotionalBanner2Props = {};

const PromotionalBanner2 = ({}: PromotionalBanner2Props) => {
	return (
		<>
			<MuiPaper elevation={0} color="none" src="https://bazaar.ui-lib.com/assets/images/products/bg-gradient.png">
				<MuiBox display="flex" justifyContent="center" alignContent="center" flexDirection="column">
					<MuiTypographyTitle gap="10px" color="white" variant="h5" fontWeight={900}>
						Ainda está em dúvida? Converse com nossos especialistas
					</MuiTypographyTitle>
					<MuiTypographySubtitle gap="10px" color="white" variant="subtitle1" fontWeight={200}>
						Estamos 24 horas por dia disponíveis para lhe atender
					</MuiTypographySubtitle>

					<MuiButton variant="text" disableElevation>
						<WhatsApp />
						Chamar no WhatsApp
					</MuiButton>
				</MuiBox>
			</MuiPaper>
		</>
	);
};

export default PromotionalBanner2;
