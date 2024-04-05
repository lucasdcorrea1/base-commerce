import { Facebook, FacebookSharp, Google, Instagram } from '@mui/icons-material';
import {} from '@mui/material';

import React from 'react';
import {
	MuiContainer,
	NextLink,
	MuiContainerBackground,
	MuiGrid,
	MuiBox,
	MuiGridContainer,
	MuiTypography,
	MuiTypographyTitle,
	NextImage,
	MuiIconButton,
} from './style';

type FooterProps = {};

const Footer = ({}: FooterProps) => (
	<MuiContainerBackground>
		<MuiContainer>
			<MuiGridContainer container>
				<MuiGrid item xs={12} sm={4}>
					<NextImage src="https://bazaar.ui-lib.com/assets/images/logo.svg" alt="Logo" width={100} height={50} objectFit="contain" />
					<MuiTypography variant="subtitle2">
						A nossa loja tem como principal objetivo vender produtos de qualidade e com preços acessíveis. Acreditamos que a moda é para
						todos e que todos devem ter acesso a ela. Aproveite nossas ofertas!
					</MuiTypography>
				</MuiGrid>
				<MuiGrid item xs={12} sm={2}>
					<MuiTypographyTitle variant="h6">Sobre nós</MuiTypographyTitle>
					<MuiBox display="flex" flexDirection="column">
						<NextLink href="/">Quem Somos</NextLink>
						<NextLink href="/">Termos de Uso</NextLink>
						<NextLink href="/">Política de Privacidade</NextLink>
					</MuiBox>
				</MuiGrid>
				<MuiGrid item xs={12} sm={3}>
					<MuiTypographyTitle variant="h6">Personalizado</MuiTypographyTitle>
					<MuiBox display="flex" flexDirection="column">
						<NextLink href="/">Dúvidas Comuns</NextLink>
						<NextLink href="/">Rastreie</NextLink>
						<NextLink href="/">Corporativo</NextLink>
						<NextLink href="/">Extorno e Reembolso</NextLink>
					</MuiBox>
				</MuiGrid>
				<MuiGrid item xs={12} sm={3}>
					<MuiTypographyTitle variant="h6">Contatos</MuiTypographyTitle>
					<MuiBox display="flex" flexDirection="column">
						<MuiTypography variant="subtitle2">Telefone: (11) 4002-8922</MuiTypography>
						<MuiTypography>Email:</MuiTypography>
						<MuiBox display="flex" gap="12px">
							<MuiIconButton>
								<FacebookSharp fontSize="small" />
							</MuiIconButton>
							<MuiIconButton>
								<Instagram fontSize="small" />
							</MuiIconButton>
							<MuiIconButton>
								<Google fontSize="small" />
							</MuiIconButton>
						</MuiBox>
					</MuiBox>
				</MuiGrid>
			</MuiGridContainer>
		</MuiContainer>
	</MuiContainerBackground>
);

export default Footer;
