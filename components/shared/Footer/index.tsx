import { FacebookSharp, Google, Instagram } from '@mui/icons-material';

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
	MuiContainerDevelopment,
	MuiButtonDevelopment,
} from './style';
import { useRouter } from 'next/router';

type FooterProps = {};

const Footer = ({}: FooterProps) => {
	const router = useRouter();

	const handleCreatedBy = () => {
		router.push('https://codecrafterrs.com.br?utm_source=codecrafterrs&utm_medium=footer&utm_campaign=codecrafterrs');
	};

	return (
		<MuiContainerBackground>
			<MuiContainer>
				<MuiGridContainer container>
					<MuiGrid item xs={12} sm={4}>
						<NextImage
							src="https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/WhatsApp Image 2025-01-27 at 02.51.32_1011ac76.png"
							alt="Logo"
							width={70}
							height={50}
							objectFit="contain"
						/>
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
							<MuiTypography>Email: suporte@codecrafterrs.com.br</MuiTypography>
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
			<MuiContainerDevelopment>
				<MuiButtonDevelopment onClick={handleCreatedBy} variant="text" color="inherit">
					Desenvolvido por CodeCrafterrs
				</MuiButtonDevelopment>
			</MuiContainerDevelopment>
		</MuiContainerBackground>
	);
};

export default Footer;
