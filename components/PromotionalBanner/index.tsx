import React from 'react';

import 'react-multi-carousel/lib/styles.css';
import { MuiPaper, MuiBox, MuiTypographyTitle, MuiTypographySubtitle, MuiTypographyDescription, MuiButton } from './style';

type PromotionalBannerProps = {};

const PromotionalBanner = ({}: PromotionalBannerProps) => {
	return (
		<>
			<MuiPaper color="none" src="/assets/images/banners/promo_01.jpg">
				<MuiBox display="flex" justifyContent="center" alignContent="center" flexDirection="column">
					<MuiTypographySubtitle gap="10px" color="white" variant="subtitle1" fontWeight={500} textAlign="center">
						Compras acima de <span color="primary">R$ 399,90</span>
					</MuiTypographySubtitle>
					<MuiTypographyTitle gap="10px" color="white" variant="h4" fontWeight={900} textAlign="center">
						Frete <span color="primary">Grátis</span>
					</MuiTypographyTitle>
					<MuiTypographyDescription gap="10px" color="white" variant="subtitle2" fontWeight={200} textAlign="center">
						Valido para região Sul e Sudeste
					</MuiTypographyDescription>
					<MuiButton variant="contained" color="primary" disableElevation>
						Ver produtos
					</MuiButton>
				</MuiBox>
			</MuiPaper>
		</>
	);
};

export default PromotionalBanner;
